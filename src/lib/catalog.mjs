// قراءة كتالوج المنتجات من جدول Google (بصيغة CSV) والتحقق منه.
// يستخدمه بناء الموقع (src/data/products.ts) وسكربت المزامنة (scripts/sync-products.mjs).

export const CATEGORIES = [
  { slug: "men", name: "عطور رجالية", hint: "منعشة، خشبية، حلوة", nameEn: "Men's fragrances", hintEn: "Fresh, woody, sweet" },
  { slug: "women", name: "عطور نسائية", hint: "زهرية، حلوة، أنيقة", nameEn: "Women's fragrances", hintEn: "Floral, sweet, elegant" },
  { slug: "unisex", name: "عطور للجنسين", hint: "شرقية وعطور للجميع", nameEn: "Unisex fragrances", hintEn: "Oriental and shared scents" },
  { slug: "skincare", name: "عناية بالبشرة", hint: "غسول، سيروم، مرطب، واقي شمس", nameEn: "Skincare", hintEn: "Cleansers, serums, moisturisers, sunscreen" },
  { slug: "makeup", name: "مكياج", hint: "ماسكارا، كونسيلر، شفاه، بودرة", nameEn: "Makeup", hintEn: "Mascara, concealer, lips, powder" },
];

// أعمدة الجدول بالترتيب الذي نقترحه. يُتعرّف على العمود بعنوانه لا بمكانه.
export const COLUMNS = [
  { header: "اسم المنتج", field: "name" },
  { header: "القسم", field: "category" },
  { header: "لمن يناسب", field: "note" },
  { header: "رابط الشراء", field: "url" },
  { header: "المتجر", field: "store" },
  { header: "العلامة التجارية", field: "brand" },
  { header: "اختيار النخبة", field: "pick" },
  { header: "الأكثر مبيعاً", field: "bestseller" },
  { header: "الاسم بالإنجليزي", field: "nameEn" },
  { header: "لمن يناسب بالإنجليزي", field: "noteEn" },
  { header: "المعرّف", field: "key" },
  { header: "المراجعة", field: "review" },
];

const TRUE_VALUES = new Set(["نعم", "ن", "yes", "y", "true", "1", "✓", "✔", "x"]);

// إزالة التشكيل والمسافات الزائدة حتى تتطابق «المعرّف» مع «المعرف» و«الأكثر مبيعاً» مع «الأكثر مبيعا».
function normalizeHeader(s) {
  return s
    .replace(/[ً-ْٰ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// محلل CSV حسب المواصفة: يدعم الفواصل والأسطر الجديدة وعلامات التنصيص داخل الخلايا.
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/**
 * يحوّل نص CSV إلى قائمة منتجات صالحة.
 * يعيد { products, warnings, missingHeaders }. الصفوف غير الصالحة تُتجاهل مع تحذير، ولا يتوقف البناء بسببها.
 */
export function parseProducts(text, { required = ["اسم المنتج", "القسم"] } = {}) {
  const rows = parseCsv(text);
  const warnings = [];
  if (rows.length === 0) return { products: [], warnings: ["الجدول فارغ"], missingHeaders: required };

  const headerIndex = new Map(rows[0].map((h, i) => [normalizeHeader(h), i]));
  const col = {};
  for (const { header, field } of COLUMNS) col[field] = headerIndex.get(normalizeHeader(header));
  const missingHeaders = required.filter((h) => headerIndex.get(normalizeHeader(h)) === undefined);
  if (missingHeaders.length) return { products: [], warnings: [], missingHeaders };

  const categoryNames = new Set(CATEGORIES.map((c) => c.name));
  const usedKeys = new Set();
  const products = [];

  rows.slice(1).forEach((r, i) => {
    const line = i + 2;
    const get = (f) => (col[f] === undefined ? "" : (r[col[f]] ?? "").trim());
    const name = get("name");
    const category = get("category").replace(/\s+/g, " ");
    if (!name) return;
    if (!categoryNames.has(category)) {
      warnings.push(`السطر ${line} («${name}»): القسم «${category}» غير معروف، فلن يظهر المنتج.`);
      return;
    }
    let url = get("url");
    if (url && !/^https?:\/\//i.test(url)) {
      warnings.push(`السطر ${line} («${name}»): رابط الشراء لا يبدأ بـ https، فسيظهر الزر رمادياً.`);
      url = "";
    }
    let store = get("store");
    if (!store && /amazon\.|amzn\.to/i.test(url)) store = "أمازون";

    let key = get("key").toLowerCase();
    if (!key || usedKeys.has(key)) key = `row-${line}`;
    usedKeys.add(key);

    products.push({
      key,
      name,
      nameEn: get("nameEn"),
      noteEn: get("noteEn"),
      brand: get("brand"),
      category,
      note: get("note"),
      url,
      store,
      pick: TRUE_VALUES.has(get("pick").toLowerCase()),
      bestseller: TRUE_VALUES.has(get("bestseller").toLowerCase()),
      review: get("review") || undefined,
    });
  });

  return { products, warnings, missingHeaders: [] };
}

// يكتب قائمة منتجات بصيغة CSV بعناوين الأعمدة العربية (لإنشاء الجدول أول مرة).
export function toCsv(products) {
  const esc = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [COLUMNS.map((c) => c.header).join(",")];
  for (const p of products) {
    lines.push(
      COLUMNS.map(({ field }) => {
        const v = p[field];
        if (field === "pick" || field === "bestseller") return v ? "نعم" : "";
        return esc(v);
      }).join(","),
    );
  }
  return lines.join("\n") + "\n";
}
