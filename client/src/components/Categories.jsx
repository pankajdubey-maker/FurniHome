import { useStore } from '../context/StoreContext.jsx';

export default function Categories({ onPick }) {
  const { categories } = useStore();
  return (
    <section className="section-space" id="categories">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">FIND YOUR STYLE</span>
            <h2>Shop by <em>Category</em></h2>
          </div>
          <p>Pieces that bring comfort, character<br className="d-none d-md-block" /> and timeless style to every room.</p>
        </div>
        <div className="row g-3">
          {categories.map(c => (
            <div className="col-6 col-lg-4" key={c.id}>
              <a href="#products" className="category-card" onClick={e => { e.preventDefault(); onPick(c.filter); }}>
                <img src={c.image} alt={`${c.name} furniture`} loading="lazy" />
                <div className="category-label"><h3>{c.name}</h3><span><i className="bi bi-arrow-up-right"></i></span></div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
