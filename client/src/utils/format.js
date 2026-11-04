export const money = n =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0);

// Branded placeholder used when a product has no image (same artwork as the original admin).
export function placeholderImage(name = 'Product') {
  const label = String(name).trim().slice(0, 28).replace(/[&<>"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f3efe8"/><rect x="36" y="36" width="728" height="528" fill="none" stroke="#d9cdbb" stroke-width="2"/><g fill="#132022"><text x="400" y="270" text-anchor="middle" font-family="Georgia,serif" font-size="42">FurniHome</text><text x="400" y="325" text-anchor="middle" font-family="Arial,sans-serif" font-size="22">Product image coming soon</text></g><text x="400" y="385" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#a8782c">${label}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

export const imageOf = p => p.image || placeholderImage(p.name);
