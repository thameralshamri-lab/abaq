// المنتجات تأتي من جدول Google. نسخة منه محفوظة في src/data/products.csv
// وتحدّثها المزامنة التلقائية (.github/workflows/sync-products.yml). لا تعدّل هذا الملف لإضافة منتج.
import raw from "./products.csv?raw";
import { CATEGORIES, parseProducts } from "../lib/catalog.mjs";

export const categories = CATEGORIES;
export type CategoryName = (typeof CATEGORIES)[number]["name"];

export interface Product {
  key: string;
  name: string;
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
for (const w of parsed.warnings) console.warn(`[النخبة] ${w}`);
if (parsed.missingHeaders.length) throw new Error(`products.csv ينقصه الأعمدة: ${parsed.missingHeaders.join("، ")}`);

export const products = parsed.products as Product[];

export function findProduct(key: string): Product | undefined {
  return products.find((p) => p.key === key);
}
