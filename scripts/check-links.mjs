// يفحص كتالوج المنتجات: الروابط الناقصة، ومعرّفات المراجعات والمقارنات غير الموجودة في الجدول.
import { readFileSync, readdirSync } from "node:fs";
import { parseProducts } from "../src/lib/catalog.mjs";

const { products, warnings } = parseProducts(readFileSync("src/data/products.csv", "utf8"));
const keys = new Set(products.map((p) => p.key));
for (const w of warnings) console.log(`! ${w}`);

let problems = 0;
for (const dir of ["src/content/reviews", "src/content/comparisons"]) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    for (const m of readFileSync(`${dir}/${f}`, "utf8").matchAll(/linkKey:\s*"?([\w-]+)"?/g)) {
      if (!keys.has(m[1])) {
        console.log(`✗ ${dir}/${f}: المعرّف «${m[1]}» غير موجود في الجدول (عمود «المعرّف»)`);
        problems++;
      }
    }
  }
}
for (const p of products) {
  if (p.url) console.log(`✓ ${p.name} → ${p.store || "(بدون اسم متجر)"}`);
  else console.log(`○ بلا رابط: ${p.name}`);
}
console.log(`\n${products.length} منتجاً، منها ${products.filter((p) => p.url).length} بروابط.`);
process.exit(problems ? 1 : 0);
