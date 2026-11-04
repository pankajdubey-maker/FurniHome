import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { money, imageOf } from '../utils/format.js';

export default function ProductModal({ productId, onClose, onAdded }) {
  const { products, addToCart } = useStore();
  const p = products.find(x => x.id === productId);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => setZoomed(false), [productId]);

  return (
    <div className={`product-modal ${p ? 'show' : ''}`} role="dialog" aria-modal="true" aria-label="Product details">
      <div className="product-modal-backdrop" onClick={onClose}></div>
      <div className="product-modal-panel">
        <button className="product-modal-close" aria-label="Close" onClick={onClose}>×</button>
        {p && (
          <div className="product-modal-layout">
            <div className="product-modal-image-wrap">
              <img src={imageOf(p)} alt={p.name} className={zoomed ? 'zoomed' : ''} onClick={() => setZoomed(z => !z)} />
              <button className="zoom-hint" onClick={() => setZoomed(z => !z)}><i className="bi bi-zoom-in"></i> Click image to zoom</button>
            </div>
            <div className="product-modal-copy">
              <span className="product-category">{p.category}</span>
              <h2>{p.name}</h2>
              <div className="product-rating"><i className="bi bi-star-fill"></i> {p.rating} ({p.reviews} reviews)</div>
              <div className="product-prices my-3">
                <span className="product-price">{money(p.price)}</span>
                {p.oldPrice > 0 && <span className="old-price">{money(p.oldPrice)}</span>}
              </div>
              <p>{p.description || 'Thoughtfully designed furniture for everyday living.'}</p>
              <p><strong>Size:</strong> {p.size || 'Please contact us for dimensions.'}</p>
              <p><strong>Material:</strong> {p.material || 'Details available on request.'}</p>
              <button className="btn btn-gold btn-lg mt-2" onClick={() => { addToCart(p); onAdded(); }}>
                <i className="bi bi-bag-plus me-2"></i>Add to Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
