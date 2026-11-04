export default function Stars({ rating }) {
  const r = Number(rating) || 0;
  return [1, 2, 3, 4, 5].map(i => {
    const cls = r >= i ? 'bi-star-fill' : r >= i - 0.5 ? 'bi-star-half' : 'bi-star';
    return <i key={i} className={`bi ${cls}`}></i>;
  });
}
