import { createRequire } from "node:module";
import fs from "node:fs";
const sharp = createRequire(import.meta.url)(
  process.env.SHARP_MODULE || "sharp",
);
const data = JSON.parse(fs.readFileSync("src/data/product/details.json"));
for (const p of Object.values(data))
  for (const im of p.images) {
    const { data: rgba, info } = await sharp("public" + im.full)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const w = info.width,
      h = info.height;
    // Whole-row interior protection preserves connected white packaging and original RGB.
    for (let y = 0; y < h; y++) {
      let left = w,
        right = -1;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (rgba[i + 3] && Math.min(rgba[i], rgba[i + 1], rgba[i + 2]) < 230) {
          left = Math.min(left, x);
          right = x;
        }
      }
      for (let x = 0; x < w; x++)
        if (x < left || x > right) rgba[(y * w + x) * 4 + 3] = 0;
    }
    im.cutout = im.src.replace(".webp", "-studio.webp");
    await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
      .webp({ lossless: true })
      .toFile("public" + im.cutout);
  }
fs.writeFileSync(
  "src/data/product/details.json",
  JSON.stringify(data, null, 2) + "\n",
);
