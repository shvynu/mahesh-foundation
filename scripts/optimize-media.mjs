/**
 * Image compression helper:  npm run optimize
 * Re-encodes every JPG/PNG under public/images to max 1920px wide (quality 82, progressive) - in place,
 * only when the result is smaller. Next.js still serves AVIF/WebP to browsers at request time.
 *
 * Video optimisation (needs ffmpeg):
 *   ffmpeg -i in.mp4 -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 96k -movflags +faststart out.mp4
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public", "images");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

let saved = 0;
for (const file of walk(root).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const input = fs.readFileSync(file);
  const img = sharp(input).rotate().resize({ width: 1920, withoutEnlargement: true });
  const out = await (/\.png$/i.test(file) ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 82, progressive: true, mozjpeg: true })).toBuffer();
  if (out.length < input.length) { fs.writeFileSync(file, out); saved += input.length - out.length; console.log(`✓ ${path.relative(root, file)}  -${((1 - out.length / input.length) * 100).toFixed(0)}%`); }
}
console.log(`Saved ${(saved / 1024).toFixed(0)} KB`);
