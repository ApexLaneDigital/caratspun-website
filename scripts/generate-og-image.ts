import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  // Background SVG with gradient overlay and text/decorative elements
  // Colors:
  // Deep Crimson: #240101
  // Garnet: #5C0B0C
  // Ruby: #7F1A19
  // Amber: #C4854D
  // Champagne: #F7C589

  const svgOverlay = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#5C0B0C" stop-opacity="0.95" />
        <stop offset="50%" stop-color="#3D0607" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#240101" stop-opacity="1" />
      </linearGradient>

      <radialGradient id="glow" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stop-color="#7F1A19" stop-opacity="0.4" />
        <stop offset="100%" stop-color="#240101" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Subtle gradient overlay -->
    <rect width="${width}" height="${height}" fill="url(#bgGradient)" />
    <rect width="${width}" height="${height}" fill="url(#glow)" />

    <!-- Elegant inner border -->
    <rect x="40" y="40" width="${width - 80}" height="${height - 80}" fill="none" stroke="#C4854D" stroke-width="1.5" stroke-opacity="0.35" />
    <rect x="48" y="48" width="${width - 96}" height="${height - 96}" fill="none" stroke="#C4854D" stroke-width="0.75" stroke-opacity="0.2" />

    <!-- Corner accents -->
    <path d="M 40 70 L 40 40 L 70 40" fill="none" stroke="#F7C589" stroke-width="2" />
    <path d="M ${width - 70} 40 L ${width - 40} 40 L ${width - 40} 70" fill="none" stroke="#F7C589" stroke-width="2" />
    <path d="M 40 ${height - 70} L 40 ${height - 40} L 70 ${height - 40}" fill="none" stroke="#F7C589" stroke-width="2" />
    <path d="M ${width - 70} ${height - 40} L ${width - 40} ${height - 40} L ${width - 40} ${height - 70}" fill="none" stroke="#F7C589" stroke-width="2" />

    <!-- Eyebrow text -->
    <text x="600" y="220" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" letter-spacing="8" fill="#C4854D" font-weight="600">
      FINE JEWELLERY &#x2022; EST. MUMBAI
    </text>

    <!-- Main Title: Carat Spun -->
    <text x="600" y="320" text-anchor="middle" font-family="Georgia, serif" font-size="78" font-weight="300" letter-spacing="3" fill="#F7C589">
      Carat Spun
    </text>

    <!-- Decorative diamond divider line in #C4854D -->
    <g transform="translate(600, 365)">
      <line x1="-200" y1="0" x2="-25" y2="0" stroke="#C4854D" stroke-width="1.5" stroke-opacity="0.8" />
      <!-- Diamond shape -->
      <polygon points="0,-7 7,0 0,7 -7,0" fill="#F7C589" stroke="#C4854D" stroke-width="1" />
      <!-- Small flanking dots -->
      <circle cx="-14" cy="0" r="2" fill="#C4854D" />
      <circle cx="14" cy="0" r="2" fill="#C4854D" />
      <line x1="25" y1="0" x2="200" y2="0" stroke="#C4854D" stroke-width="1.5" stroke-opacity="0.8" />
    </g>

    <!-- Subtitle: Crafted in Gold. Designed to Last. -->
    <text x="600" y="425" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="300" letter-spacing="4" fill="#FFFFFF" fill-opacity="0.92">
      Crafted in Gold. Designed to Last.
    </text>

    <!-- Footer details -->
    <text x="600" y="520" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" letter-spacing="3" fill="#C4854D" font-weight="500" fill-opacity="0.85">
      18K &amp; 22K GOLD &#x2022; CERTIFIED NATURAL DIAMONDS &#x2022; LUXURY SHOWROOMS
    </text>
  </svg>
  `;

  const outputPath = path.join(process.cwd(), 'public', 'og-image.jpg');

  // Solid background #5C0B0C
  const baseBg = await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: '#5C0B0C',
    },
  })
    .png()
    .toBuffer();

  await sharp(baseBg)
    .composite([
      {
        input: Buffer.from(svgOverlay),
        top: 0,
        left: 0,
      },
    ])
    .jpeg({ quality: 90 })
    .toFile(outputPath);

  const stats = fs.statSync(outputPath);
  console.log(`Generated OG Image: ${outputPath} (${(stats.size / 1024).toFixed(1)} KB)`);
}

generateOgImage().catch((err) => {
  console.error('Failed to generate OG image:', err);
  process.exit(1);
});
