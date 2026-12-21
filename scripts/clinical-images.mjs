// Encode decorative WebP artwork once at build time, before Next scans public.
// Keep the original dimensions and WebP fallback. No runtime optimizer needed.
import { mkdir, readdir, stat } from "node:fs/promises";
import sharp from "sharp";

const root = "public/clinical";
await mkdir(root + "/avif", { recursive: true });
let original = 0;
let compressed = 0;
for (const file of await readdir(root)) {
  if (!file.endsWith(".webp")) continue;
  const source = root + "/" + file;
  const destination = root + "/avif/" + file.replace(/\.webp$/, ".avif");
  const { size } = await sharp(source).avif({ quality: 55, effort: 3 }).toFile(destination);
  original += (await stat(source)).size;
  compressed += size;
}
console.log("Clinical artwork bytes", { original, compressed });
