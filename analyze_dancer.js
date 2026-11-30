import fs from 'fs';
import { PNG } from 'pngjs';

const buf = fs.readFileSync('C:/Users/User/.gemini/antigravity/brain/3dbc9892-2c8c-415b-90ef-db8ce0a94f35/.user_uploaded/media_1795870108335_b2862b5d.png');
const png = PNG.sync.read(buf);

console.log('PNG size:', png.width, 'x', png.height);

// Let's find top of head, shoulders, etc.
// Look for non-transparent pixels in top 400 rows
let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
for (let y = 0; y < png.height; y++) {
  for (let x = 0; x < png.width; x++) {
    const idx = (png.width * y + x) << 2;
    const a = png.data[idx + 3];
    const r = png.data[idx];
    const g = png.data[idx + 1];
    const b = png.data[idx + 2];
    // if not white and not fully transparent
    if (a > 20 && (r < 240 || g < 240 || b < 240)) {
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
  }
}
console.log('Bounding box of dancer body:', { minX, maxX, minY, maxY });

// Find where the shoulders / hands meet at top:
for (let y = minY; y <= minY + 200; y += 10) {
  let count = 0;
  let xs = [];
  for (let x = 0; x < png.width; x++) {
    const idx = (png.width * y + x) << 2;
    const a = png.data[idx + 3];
    const r = png.data[idx];
    if (a > 20 && r < 240) {
      count++;
      xs.push(x);
    }
  }
  if (count > 0) {
    console.log(`y=${y}: count=${count}, minX=${Math.min(...xs)}, maxX=${Math.max(...xs)}, avgX=${(xs.reduce((a,b)=>a+b,0)/count).toFixed(1)}`);
  }
}
