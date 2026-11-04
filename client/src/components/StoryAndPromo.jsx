export function Story() {
  return (
    <section className="story-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
                alt="Warm contemporary living room with carefully selected furniture" loading="lazy" />
              <div className="image-caption">Considered design. Lasting comfort.</div>
            </div>
          </div>
          <div className="col-lg-6 story-copy">
            <span className="eyebrow dark-eyebrow">THE FURNIHOME PROMISE</span>
            <h2>Good furniture.<br /><em>Better living.</em></h2>
            <p>We believe the pieces you live with should feel as good as they look. Discover timeless silhouettes, warm materials and thoughtfully selected designs for everyday life.</p>
            <a href="#categories" className="btn btn-dark-custom">Discover Our Collections <i className="bi bi-arrow-right"></i></a>
            <div className="story-stats row mt-5">
              <div className="col-6"><strong>Timeless</strong><span>Design philosophy</span></div>
              <div className="col-6"><strong>Thoughtful</strong><span>Every detail matters</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  ['bi-gem', 'Thoughtful Quality', 'Selected for lasting comfort and everyday use.'],
  ['bi-house-heart', 'Timeless Style', 'Beautiful designs that feel at home anywhere.'],
  ['bi-truck', 'Careful Delivery', 'Delivery options to make your experience easier.'],
  ['bi-chat-heart', 'Here to Help', 'Friendly support when you need a hand.']
];

export function Benefits() {
  return (
    <section className="benefits-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="eyebrow">THE FURNIHOME DIFFERENCE</span>
          <h2>More than <em>furniture.</em></h2>
        </div>
        <div className="row g-4">
          {BENEFITS.map(([icon, title, text]) => (
            <div className="col-6 col-lg-3" key={title}>
              <div className="benefit-card"><i className={`bi ${icon}`}></i><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Promo() {
  return (
    <section className="promo-section">
      <div className="promo-overlay"></div>
      <div className="container promo-content">
        <span className="eyebrow">A LITTLE SOMETHING SPECIAL</span>
        <h2>Make home your<br /><em>favourite place.</em></h2>
        <p>Discover selected pieces for your next home refresh.</p>
        <a href="#products" className="btn btn-gold btn-lg">Shop the Collection <i className="bi bi-arrow-up-right"></i></a>
      </div>
    </section>
  );
}
