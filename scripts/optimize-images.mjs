// Regenerates the optimized images in src/assets/optimized and the favicons
// in public/ from the original artwork. Run with: npm run images
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (p) => path.join(root, "src/assets", p);
const out = (p) => path.join(root, "src/assets/optimized", p);
const pub = (p) => path.join(root, "public", p);

await mkdir(out(""), { recursive: true });
await mkdir(pub(""), { recursive: true });

// Hero photo: AVIF + WebP at three widths.
for (const width of [640, 960, 1280]) {
  const base = sharp(src("website/hero_img.png")).resize({ width });
  await base.clone().avif({ quality: 50 }).toFile(out(`hero-${width}.avif`));
  await base.clone().webp({ quality: 72 }).toFile(out(`hero-${width}.webp`));
}

// Blog covers.
for (const n of [1, 2, 3]) {
  for (const width of [640, 1120]) {
    await sharp(src(`blog/blog${n}.png`))
      .resize({ width })
      .webp({ quality: 74 })
      .toFile(out(`blog${n}-${width}.webp`));
  }
}

// Service icons: black line art on white -> alpha mask, so CSS can tint them.
const icons = {
  research: "brands/ssllcicon1.png",
  data: "brands/ssllcison2.png",
  tutoring: "brands/ssllcicon3.png",
  writing: "brands/ssllcicon4.png",
};
const size = 160;
for (const [name, file] of Object.entries(icons)) {
  const trimmed = await sharp(src(file))
    .flatten({ background: "#ffffff" })
    .trim({ background: "#ffffff", threshold: 40 })
    .toBuffer();
  const alpha = await sharp(trimmed)
    .resize(size, size, { fit: "contain", background: "#ffffff" })
    .greyscale()
    .negate()
    .raw()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 3, background: "#000000" },
  })
    .joinChannel(alpha, { raw: { width: size, height: size, channels: 1 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(out(`icon-${name}.png`));
}

// Logo (the source SVG is a 395 KB trace, far too heavy to ship).
const logo = src("website/logo.svg");
await sharp(logo, { density: 96 })
  .resize(112, 112)
  .webp({ quality: 82 })
  .toFile(out("logo-112.webp"));
await sharp(logo, { density: 96 }).resize(64, 64).png().toFile(pub("favicon.png"));
await sharp(logo, { density: 96 })
  .resize(180, 180)
  .png()
  .toFile(pub("apple-touch-icon.png"));

console.log("Images optimized.");
