// Deterministic extraction requested for authentic catalog photography.
// No generative product edits, recoloring, sharpening or replacement pixels.
// Run with SHARP_MODULE pointing to an installed sharp package.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const sharp = require(process.env.SHARP_MODULE || "sharp");
const output = "public/images/category/commerce";
mkdirSync(output, { recursive: true });
const audit = [];
for (let n = 0; n < 13; n++) {
  const source = `public/images/category/catalog-${n}.png`;
  const { data, info } = await sharp(source)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const outside = new Uint8Array(w * h),
    queue = [];
  const visit = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const i = y * w + x;
    if (outside[i]) return;
    const o = i * 4;
    const rgb = [data[o], data[o + 1], data[o + 2]];
    if (
      data[o + 3] === 0 ||
      (Math.min(...rgb) >= 225 && Math.max(...rgb) - Math.min(...rgb) <= 20)
    ) {
      outside[i] = 1;
      queue.push(i);
    }
  };
  for (let x = 0; x < w; x++) {
    visit(x, 0);
    visit(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    visit(0, y);
    visit(w - 1, y);
  }
  for (let p = 0; p < queue.length; p++) {
    const i = queue[p],
      x = i % w,
      y = Math.floor(i / w);
    visit(x - 1, y);
    visit(x + 1, y);
    visit(x, y - 1);
    visit(x, y + 1);
  }
  // Preserve the entire package interior, including white headers connected to exterior highlights.
  for (let y = 0; y < h; y++) {
    let a = w,
      b = -1;
    for (let x = 0; x < w; x++) {
      if (!outside[y * w + x] && data[(y * w + x) * 4 + 3]) {
        a = Math.min(a, x);
        b = x;
      }
    }
    for (let x = a; x <= b; x++) outside[y * w + x] = 0;
  }
  let left = w,
    top = h,
    right = 0,
    bottom = 0;
  for (let i = 0; i < w * h; i++) {
    if (outside[i]) data[i * 4 + 3] = 0;
    else if (data[i * 4 + 3]) {
      left = Math.min(left, i % w);
      right = Math.max(right, i % w);
      top = Math.min(top, Math.floor(i / w));
      bottom = Math.max(bottom, Math.floor(i / w));
    }
  }
  const bounds = {
    left,
    top,
    width: right - left + 1,
    height: bottom - top + 1,
  };
  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract(bounds)
    .webp({ lossless: true })
    .toFile(`${output}/product-${n}.webp`);
  audit.push({
    source,
    output: `${output}/product-${n}.webp`,
    bounds,
    method:
      "edge-connected neutral background alpha only; opaque RGB preserved; lossless WebP",
  });
}
writeFileSync(
  "docs/category/high-end-commerce/product-assets.json",
  JSON.stringify(audit, null, 2) + "\n",
);
const generated =
  "/home/tijana/.codex/generated_images/01a231eb-7b06-7771-a229-ab4f4a85568c/";
for (const [src, name, width] of [
  ["exec-be41df2a-09e5-4c0f-aa42-cf2b27f811c9.png", "stone-espresso", 720],
  ["exec-4d7d2445-e747-4bab-89de-d91e215006a3.png", "stone-champagne", 720],
  ["exec-fdb9ad05-e6ef-4867-9d02-dbdaeb8c11f9.png", "hero-desktop", 2000],
  ["exec-49747e65-bbbd-4bd8-a1bf-b457d68d9a70.png", "hero-mobile", 900],
  ["exec-e6a434f1-e744-4a88-b8b3-d3eedd98660d.png", "guide-desktop", 1800],
]) {
  await sharp(generated + src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(`${output}/${name}.webp`);
}
await sharp(generated + "exec-e6a434f1-e744-4a88-b8b3-d3eedd98660d.png")
  .extract({ left: 0, top: 0, width: 1000, height: 724 })
  .resize({ width: 700 })
  .webp({ quality: 84 })
  .toFile(`${output}/guide-mobile.webp`);
