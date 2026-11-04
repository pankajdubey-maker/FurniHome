import { useMemo } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from './ProductCard.jsx';

export default function Products({ filter, search, wishlistOnly, onFilter, onViewAll, onOpen }) {
  const { products, categories, wishlist } = useStore();

  // Category filters + any product category that has no tile yet (same logic as the original).
  const filters = useMemo(() => {
    const list = categories.map(c => ({ filter: c.filter, label: c.name }));
    const known = new Set(list.map(c => c.filter));
    products.forEach(p => { if (!known.has(p.category)) { list.push({ filter: p.category, label: p.category }); known.add(p.category); } });
    return list;
  }, [categories, products]);

  const visible = products.filter(p =>
    (filter === 'All' || p.category === filter) &&
    `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()) &&
    (!wishlistOnly || wishlist.includes(p.id))
  );

  return (
    <section className="section-space products-section" id="products">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">MADE TO BE LOVED</span>
            <h2>Curated <em>Favourites</em></h2>
          </div>
          <a href="#products" className="text-link" onClick={onViewAll}>View Collection <i className="bi bi-arrow-up-right"></i></a>
        </div>

        <div className="product-filters">
          <button className={`filter-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => onFilter('All')}>All Pieces</button>
          {filters.map(f => (
            <button key={f.filter} className={`filter-btn ${filter === f.filter ? 'active' : ''}`} onClick={() => onFilter(f.filter)}>{f.label}</button>
          ))}
        </div>

        <div className="row g-4">
          {visible.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} />)}
        </div>
        {visible.length === 0 && <p className="empty-state">No matching products found. Try another search.</p>}
      </div>
    </section>
  );
}
