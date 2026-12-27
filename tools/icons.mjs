// Custom geometric MX payroll breakdown emblem (#22543d & #f5f3ec).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;
      // Clean rounded card border + stacked paycheck bars (net + ISR + IMSS)
      const inFrame = nx > 0.16 && nx < 0.84 && ny > 0.20 && ny < 0.80;
      const onBorder = inFrame && (nx < 0.21 || nx > 0.79 || ny < 0.25 || ny > 0.75);
      const bar1 = nx > 0.28 && nx < 0.72 && ny > 0.34 && ny < 0.42;
      const bar2 = nx > 0.28 && nx < 0.58 && ny > 0.48 && ny < 0.55;
      const bar3 = nx > 0.28 && nx < 0.48 && ny > 0.61 && ny < 0.68;
      const dot = (nx - 0.68) ** 2 + (ny - 0.62) ** 2 < 0.045 ** 2;
      const ink = onBorder || bar1 || bar2 || bar3 || dot;
      data.writeUIntBE(ink ? 0xf5f3ec : 0x22543d, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
