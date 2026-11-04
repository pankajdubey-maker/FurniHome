import { useStore } from '../context/StoreContext.jsx';
import { money, imageOf } from '../utils/format.js';
import Stars from './Stars.jsx';

export default function ProductCard({ product: p, onOpen }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const liked = wishlist.includes(p.id);

  return (
    <div className="col-6 col-lg-4 col-xl-3">
      <article className="product-card" onClick={() => onOpen(p.id)}>
        <div className="product-image">
          <img src={imageOf(p)} alt={p.name} loading="lazy" />
          {p.badge && <span className="product-badge">{p.badge}</span>}
          <button className={`wishlist-btn ${liked ? 'selected' : ''}`} aria-label="Toggle wishlist"
            onClick={e => { e.stopPropagation(); toggleWishlist(p.id); }}>
            <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>
        <div className="product-info">
          <span className="product-category">{p.category}</span>
          <h3>{p.name}</h3>
          <div className="product-rating"><Stars rating={p.rating} /><span>{p.rating} ({p.reviews})</span></div>
          <div className="product-prices">
            <span className="product-price">{money(p.price)}</span>
            {p.oldPrice > 0 && <span className="old-price">{money(p.oldPrice)}</span>}
          </div>
          <button className="add-cart-btn" onClick={e => { e.stopPropagation(); addToCart(p); }}>
            <i className="bi bi-bag-plus me-1"></i> Add to Bag
          </button>
        </div>
      </article>
    </div>
  );
}
