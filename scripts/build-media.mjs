import sharp from "sharp";
import { mkdirSync, copyFileSync, readdirSync } from "fs";
import path from "path";

const SRC = "/mnt/sagar/Portfolio/assets";
const OUT = path.join(import.meta.dirname, "..", "public", "media");
mkdirSync(OUT, { recursive: true });

// [source, output base name, width, quality]
const images = [
  ["images/i01-cosmic-os.png", "proj-cosmic-os", 900, 82],
  ["images/i02-vitimcloud.png", "proj-vitimcloud", 900, 82],
  ["images/i03-dharmatex.png", "proj-dharmatex", 900, 82],
  ["images/i04-prochamps.png", "proj-prochamps", 900, 82],
  ["images/i05-vetpro.png", "proj-vetpro", 900, 82],
  ["images/i08-sounding-rocket.png", "art-sounding-rocket", 1600, 80],
  ["images/i09-satellite.png", "art-satellite", 1600, 80],
  ["images/i10-nozzle-blueprint.png", "art-nozzle", 1600, 80],
  ["images/i11-kapton-foil.png", "tex-kapton", 1024, 78],
  ["images/p1-portrait-placeholder.png", "photo-portrait", 900, 84],
  ["images/p2-speaker-placeholder.png", "photo-speaking", 1600, 82],
  ["images/p3-working-placeholder.png", "photo-working", 1600, 82],
  ["keyframes/k1-launchpad.png", "poster-launchpad", 1920, 78],
  ["keyframes/k2-nebula.png", "poster-nebula", 1920, 75],
  ["keyframes/k3-orbital-earth.png", "poster-orbital", 1920, 75],
  ["keyframes/k4-aurora.png", "poster-aurora", 1920, 75],
  ["keyframes/k5-docking.png", "poster-docking", 1920, 75],
];

for (const [src, name, width, quality] of images) {
  const out = path.join(OUT, `${name}.webp`);
  await sharp(path.join(SRC, src)).resize({ width }).webp({ quality }).toFile(out);
  console.log("img ", name);
}

// OG image: exact 1200x630 jpg
await sharp(path.join(SRC, "images/i12-og-share.png"))
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 85 })
  .toFile(path.join(OUT, "og.jpg"));
console.log("img  og");

for (const f of readdirSync(path.join(SRC, "videos"))) {
  copyFileSync(path.join(SRC, "videos", f), path.join(OUT, f));
  console.log("vid ", f);
}
console.log("done");
