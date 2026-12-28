// Makes the smaller sizes next/image asks for: public/img/<id>/N.webp -> N-480.webp, N-828.webp, N-1200.webp
// Run after scripts/images.mjs: node scripts/variants.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = "public/img";
for (const dir of fs.readdirSync(root)) {
  for (const f of fs.readdirSync(path.join(root, dir))) {
    if (!/^\d+\.webp$/.test(f)) continue;
    for (const w of [480, 828, 1200]) {
      const out = path.join(root, dir, f.replace(".webp", `-${w}.webp`));
      if (fs.existsSync(out)) continue;
      await sharp(path.join(root, dir, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
    }
  }
}
