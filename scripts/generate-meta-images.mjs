// Generates the favicon set and a placeholder social preview image in public/.
// Run with: npm run meta-images
//
//   public/favicon.ico            16 + 32 + 48 px (from public/favicon.svg)
//   public/apple-touch-icon.png   180 x 180
//   public/icon-192.png           192 x 192  (web manifest)
//   public/icon-512.png           512 x 512  (web manifest)
//   public/og-image.png           1200 x 630 (placeholder: replace with your own design)
//
// Pass --skip-og to regenerate only the icons (keeps a custom og-image.png).
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

const svg = await readFile("public/favicon.svg");
const png = (size) => sharp(svg, { density: 72 * (size / 64) * 2 }).resize(size, size).png().toBuffer();

// ICO container with embedded PNG images (supported by every current browser).
async function ico(sizes) {
  const images = await Promise.all(sizes.map(png));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e);
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  return Buffer.concat([header, ...images]);
}

await writeFile("public/favicon.ico", await ico([16, 32, 48]));
await writeFile("public/apple-touch-icon.png", await png(180));
await writeFile("public/icon-192.png", await png(192));
await writeFile("public/icon-512.png", await png(512));
console.log("favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png");

if (!process.argv.includes("--skip-og")) {
  const W = 1200;
  const H = 630;
  const font = "Kanit, 'Segoe UI', Arial, sans-serif";
  const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="v" cx="0.12" cy="0.1" r="0.75">
      <stop offset="0" stop-color="#7621B0" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#7621B0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="c" cx="0.85" cy="0.95" r="0.6">
      <stop offset="0" stop-color="#22D3EE" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#22D3EE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="h" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#BBCCD7"/>
      <stop offset="1" stop-color="#8A949E"/>
    </linearGradient>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#A55EEA"/>
      <stop offset="0.7" stop-color="#22D3EE"/>
      <stop offset="1" stop-color="#E58A3C"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0C0C0C"/>
  <rect width="${W}" height="${H}" fill="url(#v)"/>
  <rect width="${W}" height="${H}" fill="url(#c)"/>
  <text x="72" y="190" font-family="${font}" font-size="26" letter-spacing="6" fill="#D7E2EA" fill-opacity="0.6">PORTFOLIO</text>
  <text x="68" y="290" font-family="${font}" font-size="84" font-weight="800" fill="url(#h)">Mohamed</text>
  <text x="68" y="380" font-family="${font}" font-size="84" font-weight="800" fill="url(#h)">Rahmani</text>
  <rect x="72" y="418" width="120" height="5" rx="2.5" fill="url(#a)"/>
  <text x="72" y="482" font-family="${font}" font-size="36" font-weight="600" fill="#D7E2EA">AI &amp; Data Science Engineer</text>
  <text x="72" y="530" font-family="${font}" font-size="24" fill="#D7E2EA" fill-opacity="0.65">Software Engineer · Full-Stack (.NET, Angular, Python)</text>
</svg>`);

  const portrait = await sharp("public/me/portrait.webp").resize({ height: 600 }).png().toBuffer();
  const { width: pw = 480 } = await sharp(portrait).metadata();

  const info = await sharp(background)
    .composite([{ input: portrait, left: W - pw - 40, top: H - 600 }])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile("public/og-image.png");
  console.log(`og-image.png  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
