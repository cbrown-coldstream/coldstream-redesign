// GALLERY IMAGES — the job photographs, from the raw pull to what the catalog pages serve.
//
// Source: _assets-source/gallery/{market}/ (gitignored). Those are the full-size files exactly as
// they came out of Contractors Cloud on 2026-10-20, picked per market for the "Our Work" catalog.
// They stay untouched so a crop or a blur can be redone later from the real thing.
//
// Output: public/photos/gallery/{market}/{name}-{w}x{h}.{jpg,webp} at two widths, plus
// src/data/generated/gallery-photos.json with the real pixel size of every variant. jobs.js reads
// that file for `w` and `h`, so no dimension in the gallery is ever typed by hand — the contract
// in contracts.js requires real ones, because they are what stop the page shifting as it loads.
//
// TWO THINGS HAPPEN TO EVERY PHOTO THAT DO NOT HAPPEN TO OTHER ASSETS.
//
//   · REDACTION. House numbers are blurred before anything is resized. The boxes are percentages
//     of the frame, measured on a gridded preview, so they survive a re-export at another size.
//     A box is the only way a number leaves the frame: cropping changes the composition the
//     photographer chose, and a photo where the number cannot be blurred cleanly is dropped.
//
//   · METADATA IS STRIPPED. sharp writes no EXIF unless asked, and these files are never asked —
//     phone photos carry GPS coordinates, which on a page that names the town is the address.
//
// Run: npm run gallery:images. Not part of `npm run build`: the sources are not in the repo, and
// the outputs are committed, so a fresh clone builds without them.
import sharp from "sharp";
import { readdirSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "_assets-source/gallery");
const OUT = join(root, "public/photos/gallery");
const MANIFEST = join(root, "src/data/generated/gallery-photos.json");

const WIDTHS = [800, 1600];

// [left, top, width, height] as percentages of the full frame. Measured 2026-10-20.
// columbus-galloway-roofing-01 was flagged at pull time and checked: no number is legible, so it
// has no box rather than a precautionary one over an empty wall.
const REDACT = {
  "cincinnati-milford-siding-03": [[23, 31.5, 7.5, 7]],
  "columbus-columbus-roofing-03": [[57.5, 59.5, 6, 8]],
  "columbus-lewis-center-siding-01": [[55.7, 52.9, 1.4, 2.4]],
  "st-louis-affton-roofing-01": [[70, 86.5, 4, 7]],
  "st-louis-affton-roofing-02": [[29.8, 50, 3, 4.5]],
};

const pct = (v, total) => Math.round((v / 100) * total);

async function redacted(file, name) {
  // .rotate() bakes the EXIF orientation in BEFORE the boxes are placed, so a box measured on the
  // upright preview lands on the upright pixels.
  const base = sharp(file).rotate();
  const boxes = REDACT[name];
  if (!boxes) return base.toBuffer();
  const buf = await base.toBuffer();
  const { width: W, height: H } = await sharp(buf).metadata();
  const patches = await Promise.all(boxes.map(async ([l, t, w, h]) => {
    const region = { left: pct(l, W), top: pct(t, H), width: Math.max(1, pct(w, W)), height: Math.max(1, pct(h, H)) };
    const input = await sharp(buf).extract(region).blur(Math.max(6, Math.round(region.width / 4))).toBuffer();
    return { input, left: region.left, top: region.top };
  }));
  return sharp(buf).composite(patches).toBuffer();
}

const manifest = {};
for (const market of readdirSync(SRC).filter((d) => !d.startsWith("."))) {
  const dir = join(SRC, market);
  mkdirSync(join(OUT, market), { recursive: true });
  for (const f of readdirSync(dir).filter((x) => /\.(jpe?g|png)$/i.test(x)).sort()) {
    const name = f.replace(/\.(jpe?g|png)$/i, "");
    const buf = await redacted(join(dir, f), name);
    const { width: W } = await sharp(buf).metadata();
    const variants = [];
    // A 640px original gets one variant at its own size — upscaling invents detail that was not
    // photographed, and the srcset would advertise a sharpness the file does not have.
    for (const target of [...new Set(WIDTHS.map((w) => Math.min(w, W)))]) {
      const resized = await sharp(buf).resize({ width: target, withoutEnlargement: true }).toBuffer();
      const { width: w, height: h } = await sharp(resized).metadata();
      const stem = `/photos/gallery/${market}/${name.replace(`${market}-`, "")}-${w}x${h}`;
      await sharp(resized).jpeg({ quality: 78, mozjpeg: true }).toFile(join(root, "public", `${stem}.jpg`));
      await sharp(resized).webp({ quality: 74 }).toFile(join(root, "public", `${stem}.webp`));
      variants.push({ w, h, jpg: `${stem}.jpg`, webp: `${stem}.webp` });
    }
    manifest[name] = { market, redacted: Boolean(REDACT[name]), variants };
    console.log(`  ${REDACT[name] ? "▒" : "✓"} ${name.padEnd(42)} ${variants.map((v) => `${v.w}x${v.h}`).join(" · ")}`);
  }
}

if (!existsSync(dirname(MANIFEST))) mkdirSync(dirname(MANIFEST), { recursive: true });
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n  ${Object.keys(manifest).length} photos → public/photos/gallery/, sizes in src/data/generated/gallery-photos.json\n`);
