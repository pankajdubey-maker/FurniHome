import { useStore } from '../context/StoreContext.jsx';

export default function Hero() {
  const { content: c } = useStore();
  return (
    <section className="hero" id="home" style={c?.bannerImage ? { backgroundImage: `url("${c.bannerImage}")` } : undefined}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <span className="eyebrow">{c?.heroEyebrow}</span>
        <h1>{c?.heroLine1}<br /><em>{c?.heroLine2}</em></h1>
        <p>{c?.heroDescription}</p>
        <div className="d-flex flex-wrap gap-3 mt-4">
          <a href="#products" className="btn btn-gold btn-lg">{c?.heroButton1} <i className="bi bi-arrow-up-right"></i></a>
          <a href="#categories" className="btn btn-outline-light btn-lg">{c?.heroButton2}</a>
        </div>
        <div className="hero-note"><span></span> Crafted for comfort. Designed to last.</div>
      </div>
      <div className="hero-number">01 <span>/ 04</span></div>
    </section>
  );
}
