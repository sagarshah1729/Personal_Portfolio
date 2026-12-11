// Optimises the real photos in media-src/ into public/media/*.webp.
// Usage: node scripts/build-media.mjs
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "media-src");
const OUT = path.join(root, "public", "media");

// [source file, output base name, max width, quality]
const images = [
  ["portrait.webp", "me-portrait", 1100, 82],
  ["talk-ai.jpg", "talk-ai", 1600, 80],
  ["talk-aws-1.jpg", "talk-aws-1", 1280, 80],
  ["talk-aws-2.jpg", "talk-aws-2", 800, 80],
  ["mic.png", "me-mic", 807, 84],
  ["sgs-team.jpg", "sgs-team", 1280, 78],
  ["talk-aws-award.jpg", "talk-aws-award", 1280, 80],
  ["talk-intro-ai-1.jpg", "talk-intro-ai-1", 1280, 80],
  ["talk-intro-ai-2.jpg", "talk-intro-ai-2", 1280, 80],
  ["talk-intro-ai-3.jpg", "talk-intro-ai-3", 1280, 80],
  ["cosmic/review.jpg", "cosmic-review", 1280, 80],
  ["cosmic/quasar.jpg", "cosmic-quasar", 590, 84],
  ["cosmic/about-light.jpg", "cosmic-about-light", 720, 84],
  ["cosmic/mockup.jpg", "cosmic-mockup", 1280, 82],
  ["cosmic/corona.jpg", "cosmic-corona", 759, 84],
  ["cosmic/lockscreen.jpg", "cosmic-lockscreen", 590, 84],
  ["dharmatex/icon.png", "dharmatex-icon", 192, 90],
  ["dharmatex/app-1.png", "dharmatex-app-1", 540, 82],
  ["dharmatex/app-2.png", "dharmatex-app-2", 540, 82],
  ["dharmatex/app-3.png", "dharmatex-app-3", 540, 82],
  ["dharmatex/app-4.png", "dharmatex-app-4", 540, 82],
  ["dharmatex/app-5.png", "dharmatex-app-5", 540, 82],
];

for (const [src, name, width, quality] of images) {
  const info = await sharp(path.join(SRC, src))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(path.join(OUT, `${name}.webp`));
  console.log(name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
}

// The Cosmic-OS clip (public/media/cosmic-galaxy.mp4) is cut from media-src/cosmic/galaxy-recording.mp4 with ffmpeg:
//   ffmpeg -t 64 -i galaxy-recording.mp4 -an -vf "setpts=PTS/2.5,fps=30,scale=480:-2" -c:v libx264 -crf 29 \
//     -preset slow -pix_fmt yuv420p -movflags +faststart cosmic-galaxy.mp4
