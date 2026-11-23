import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function generateFavicons() {
  // SVG source: GC monogram in brand colors - #F7C589 letters on #5C0B0C circle background
  const size = 512;
  const svgMonogram = `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="256" cy="256" r="248" fill="#5C0B0C" stroke="#C4854D" stroke-width="12" />
    <circle cx="256" cy="256" r="236" fill="none" stroke="#F7C589" stroke-width="3" stroke-dasharray="8 6" opacity="0.6" />
    <text x="256" y="320" text-anchor="middle" font-family="Georgia, serif" font-size="220" font-weight="bold" fill="#F7C589" letter-spacing="-6">
      GC
    </text>
  </svg>
  `;

  const publicDir = path.join(process.cwd(), 'public');
  const svgBuffer = Buffer.from(svgMonogram);

  // 1. 16x16 PNG
  const p16 = path.join(publicDir, 'favicon-16x16.png');
  await sharp(svgBuffer).resize(16, 16).png().toFile(p16);

  // 2. 32x32 PNG
  const p32 = path.join(publicDir, 'favicon-32x32.png');
  await sharp(svgBuffer).resize(32, 32).png().toFile(p32);

  // 3. 180x180 PNG (apple-touch-icon)
  const p180 = path.join(publicDir, 'apple-touch-icon.png');
  await sharp(svgBuffer).resize(180, 180).png().toFile(p180);

  // 4. favicon.ico (copy 32x32 PNG as .ico)
  const pIco = path.join(publicDir, 'favicon.ico');
  fs.copyFileSync(p32, pIco);

  console.log('Favicon files generated successfully:');
  console.log(`- ${p16} (${fs.statSync(p16).size} bytes)`);
  console.log(`- ${p32} (${fs.statSync(p32).size} bytes)`);
  console.log(`- ${p180} (${fs.statSync(p180).size} bytes)`);
  console.log(`- ${pIco} (${fs.statSync(pIco).size} bytes)`);
}

generateFavicons().catch((err) => {
  console.error('Failed to generate favicons:', err);
  process.exit(1);
});
