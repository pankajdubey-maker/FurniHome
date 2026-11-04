import { useEffect, useRef } from 'react';

// Decorative, intentionally non-scannable pattern (same drawing as the original script.js).
export default function DemoQr() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); const size = 29, cell = canvas.width / size;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    let seed = 1729;
    const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    ctx.fillStyle = '#111a1d';
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const inFinder = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
      if (!inFinder && rand() > 0.52) ctx.fillRect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell), Math.ceil(cell));
    }
    [[0, 0], [size - 7, 0], [0, size - 7]].forEach(([sx, sy]) => {
      ctx.fillStyle = '#111a1d'; ctx.fillRect(sx * cell, sy * cell, 7 * cell, 7 * cell);
      ctx.fillStyle = '#fff'; ctx.fillRect((sx + 1) * cell, (sy + 1) * cell, 5 * cell, 5 * cell);
      ctx.fillStyle = '#111a1d'; ctx.fillRect((sx + 2) * cell, (sy + 2) * cell, 3 * cell, 3 * cell);
    });
  }, []);
  return <canvas ref={ref} width="180" height="180" aria-label="Illustrative dummy QR code" />;
}
