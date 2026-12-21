// One-off: converts source photos into optimised WebP in public/img and writes src/data/images.json
// Usage: node scripts/images.mjs "<path to source images folder>"
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Pass the source images folder");
const out = "public/img";
const manifestPath = "src/data/images.json";
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

for (const dir of fs.readdirSync(src)) {
  const full = path.join(src, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  const files = fs.readdirSync(full).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  fs.mkdirSync(path.join(out, dir), { recursive: true });
  manifest[dir] = [];
  for (const [i, f] of files.entries()) {
    const info = await sharp(path.join(full, f))
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(out, dir, `${i + 1}.webp`));
    manifest[dir].push({ src: `/img/${dir}/${i + 1}.webp`, w: info.width, h: info.height });
  }
  console.log(dir, files.length);
}
fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
