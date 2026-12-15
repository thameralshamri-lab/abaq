// يجلب جدول المنتجات من Google ويحدّث src/data/products.csv إن تغيّر.
// الاستخدام: node scripts/sync-products.mjs            (يقرأ الرابط من data-source.json)
//            node scripts/sync-products.mjs ملف.csv    (للتجربة من ملف محلي)
// لا يكتب شيئاً إن كان الجدول فارغاً أو ناقص الأعمدة، حتى لا يُمسح الموقع بالخطأ.
import { readFileSync, writeFileSync } from "node:fs";
import { parseProducts } from "../src/lib/catalog.mjs";

const TARGET = "src/data/products.csv";
const arg = process.argv[2];

async function load() {
  if (arg) return readFileSync(arg, "utf8");
  const { productsCsvUrl: url, syncPaused } = JSON.parse(readFileSync("data-source.json", "utf8"));
  if (syncPaused) {
    console.log("المزامنة متوقفة مؤقتاً (syncPaused في data-source.json).");
    process.exit(0);
  }
  if (!url) {
    console.log("لا يوجد رابط جدول في data-source.json، فلا مزامنة.");
    process.exit(0);
  }
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`فشل جلب الجدول: HTTP ${res.status}`);
  const type = res.headers.get("content-type") || "";
  const text = await res.text();
  if (!/csv|text\/plain/i.test(type) || /^\s*</.test(text)) {
    throw new Error(`الرابط لا يعيد CSV (نوع المحتوى: ${type}). تأكد أنه رابط «نشر على الويب» بصيغة CSV.`);
  }
  return text;
}

const text = (await load()).replace(/\r\n/g, "\n");
// الأعمدة الإنجليزية مطلوبة في المزامنة، حتى لا تُمسح النصوص الإنجليزية من الموقع إن حُذفت من الجدول بالخطأ.
const { products, warnings, missingHeaders } = parseProducts(text, {
  required: ["اسم المنتج", "القسم", "الاسم بالإنجليزي", "لمن يناسب بالإنجليزي"],
});

if (missingHeaders.length) {
  console.error(`::error::الجدول ينقصه الأعمدة: ${missingHeaders.join("، ")}. لم يتغيّر الموقع.`);
  process.exit(1);
}
if (products.length === 0) {
  console.error("::error::لا توجد منتجات صالحة في الجدول. لم يتغيّر الموقع.");
  process.exit(1);
}
for (const w of warnings) console.log(`::warning::${w}`);

let current = "";
try {
  current = readFileSync(TARGET, "utf8");
} catch {}
const next = text.endsWith("\n") ? text : text + "\n";
if (current === next) {
  console.log(`لا تغيير (${products.length} منتجاً).`);
} else {
  writeFileSync(TARGET, next);
  console.log(`تم التحديث: ${products.length} منتجاً.`);
}
