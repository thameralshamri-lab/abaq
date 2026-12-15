// المنتجات تأتي من جدول Google. نسخة منه محفوظة في src/data/products.csv
// وتحدّثها المزامنة التلقائية (.github/workflows/sync-products.yml). لا تعدّل هذا الملف لإضافة منتج.
import raw from "./products.csv?raw";
import { CATEGORIES, parseProducts } from "../lib/catalog.mjs";

export const categories = CATEGORIES;
export type CategoryName = (typeof CATEGORIES)[number]["name"];

export interface Product {
  key: string;
  name: string;
  nameEn: string;
  noteEn: string;
  brand: string;
  category: CategoryName;
  note: string;
  url: string;
  store: string;
  pick: boolean;
  bestseller: boolean;
  review?: string;
}

const parsed = parseProducts(raw);
for (const w of parsed.warnings) console.warn(`[عبير الشرق] ${w}`);
if (parsed.missingHeaders.length) throw new Error(`products.csv ينقصه الأعمدة: ${parsed.missingHeaders.join("، ")}`);

export const products = parsed.products as Product[];

export function findProduct(key: string): Product | undefined {
  return products.find((p) => p.key === key);
}

/** الاسم والوصف بلغة الصفحة. إن لم يُكتب بالإنجليزي يُعرض العربي. */
export function productText(p: Product, lang: "ar" | "en") {
  return lang === "en" ? { name: p.nameEn || p.name, note: p.noteEn || p.note } : { name: p.name, note: p.note };
}

export function categoryText(name: string, lang: "ar" | "en") {
  const c = CATEGORIES.find((c) => c.name === name);
  return lang === "en" && c ? { name: c.nameEn, hint: c.hintEn } : { name, hint: c?.hint ?? "" };
}
