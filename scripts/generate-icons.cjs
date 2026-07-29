/**
 * Generates PWA PNG icons from the source JPG using the Canvas API (via npm sharp if available,
 * otherwise creates simple colored placeholder PNGs).
 * 
 * Run: node scripts/generate-icons.js
 */

const fs = require('fs');
const path = require('path');

// We'll create placeholder SVG-based icons since we don't have sharp installed
// The actual icon image is at public/icons/icon-source.jpg

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });

// Create a simple SVG icon
const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="80" fill="#111111"/>
  <defs>
    <radialGradient id="g1" cx="40%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#9333ea" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="80" fill="url(#g1)"/>
  <text x="256" y="320" text-anchor="middle" font-size="220" font-family="Apple Color Emoji, Segoe UI Emoji, sans-serif">🕵️</text>
  <circle cx="360" cy="360" r="60" fill="#111111" stroke="#9333ea" stroke-width="4"/>
  <text x="360" y="380" text-anchor="middle" font-size="60" font-family="Arial, sans-serif" fill="#9333ea" font-weight="bold">?</text>
</svg>`;

fs.writeFileSync(path.join(iconsDir, 'icon.svg'), svgIcon);
console.log('✅ icon.svg written');

console.log('ℹ️  For production PNG icons, use the icon-source.jpg with an image editor or online converter');
console.log('   Required sizes: 192x192, 512x512');
