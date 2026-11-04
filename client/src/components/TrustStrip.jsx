const ITEMS = [
  ['bi-award', 'Premium Craftsmanship'],
  ['bi-truck', 'Careful Home Delivery'],
  ['bi-shield-check', 'Secure Checkout'],
  ['bi-arrow-repeat', 'Easy Returns']
];

export default function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container">
        <div className="row g-3 text-center">
          {ITEMS.map(([icon, label]) => (
            <div className="col-6 col-lg-3" key={label}><i className={`bi ${icon}`}></i> {label}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
