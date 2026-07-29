// Creates minimal valid PNG files for PWA icons
// Uses raw PNG encoding without any external dependencies

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function createPNG(size, r, g, b) {
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  function makeChunk(type, data) {
    const typeBuffer = Buffer.from(type, 'ascii');
    const crc = crc32(Buffer.concat([typeBuffer, data]));
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const crcBuffer = Buffer.alloc(4);
    crcBuffer.writeUInt32BE(crc >>> 0, 0);
    return Buffer.concat([len, typeBuffer, data, crcBuffer]);
  }

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(size, 0);  // width
  ihdrData.writeUInt32BE(size, 4);  // height
  ihdrData[8] = 8;   // bit depth
  ihdrData[9] = 2;   // color type: RGB
  ihdrData[10] = 0;  // compression
  ihdrData[11] = 0;  // filter
  ihdrData[12] = 0;  // interlace

  // Raw image data
  const rowSize = size * 3 + 1; // 1 filter byte + RGB
  const raw = Buffer.alloc(size * rowSize);
  for (let y = 0; y < size; y++) {
    raw[y * rowSize] = 0; // filter type: None
    for (let x = 0; x < size; x++) {
      // Purple gradient circle on dark background
      const dx = x - size / 2;
      const dy = y - size / 2;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = size * 0.4;
      if (dist < maxDist) {
        const t = 1 - dist / maxDist;
        raw[y * rowSize + 1 + x * 3] = Math.round(r * t + 17);
        raw[y * rowSize + 2 + x * 3] = Math.round(g * t + 17);
        raw[y * rowSize + 3 + x * 3] = Math.round(b * t + 17);
      } else {
        raw[y * rowSize + 1 + x * 3] = 17; // #111 background
        raw[y * rowSize + 2 + x * 3] = 17;
        raw[y * rowSize + 3 + x * 3] = 17;
      }
    }
  }

  const compressed = zlib.deflateSync(raw);
  const idat = makeChunk('IDAT', compressed);
  const ihdr = makeChunk('IHDR', ihdrData);
  const iend = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

// CRC32 implementation
function crc32(buf) {
  let crc = 0xFFFFFFFF;
  const table = makeCRCTable();
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ 0xFFFFFFFF);
}

function makeCRCTable() {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  return table;
}

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });

// Purple: 147, 51, 234 — generate gradient icons
fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), createPNG(192, 147, 51, 234));
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), createPNG(512, 147, 51, 234));
fs.writeFileSync(path.join(iconsDir, 'icon-512-maskable.png'), createPNG(512, 6, 182, 212));

console.log('✅ PNG icons generated: icon-192.png, icon-512.png, icon-512-maskable.png');
