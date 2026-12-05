// يفحص روابط الأفلييت: ما المفاتيح الناقصة، وأي مفتاح مستخدم في المحتوى وغير موجود في الملف.
import { readFileSync, readdirSync } from "node:fs";

const links = JSON.parse(readFileSync("src/data/affiliate-links.json", "utf8"));
const used = new Set();
for (const dir of ["src/content/reviews", "src/content/comparisons"]) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    for (const m of readFileSync(`${dir}/${f}`, "utf8").matchAll(/linkKey:\s*"?([\w-]+)"?/g)) used.add(m[1]);
  }
}

// مفاتيح الكتالوج في src/data/products.ts
for (const m of readFileSync("src/data/products.ts", "utf8").matchAll(/key:\s*"([\w-]+)"/g)) used.add(m[1]);

let problems = 0;
for (const key of used) {
  if (!links[key]) { console.log(`✗ مفتاح غير موجود في الملف: ${key}`); problems++; }
  else if (!/^https?:\/\//.test(links[key].url)) { console.log(`○ رابط فارغ: ${key}`); problems++; }
  else console.log(`✓ ${key} → ${links[key].store || "(بدون اسم متجر)"}`);
}
for (const key of Object.keys(links)) if (!used.has(key)) console.log(`· مفتاح غير مستخدم في أي صفحة: ${key}`);
console.log(problems ? `\n${problems} رابط يحتاج إضافة.` : "\nكل الروابط جاهزة.");
