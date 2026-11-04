import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';

export default function Navbar({ onToggleSearch, onWishlist, onOpenCart }) {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="announcement text-center">Complimentary delivery on orders above ₹25,000</div>
      <nav className="navbar navbar-expand-lg navbar-dark main-nav sticky-top">
        <div className="container">
          <a className="navbar-brand brand" href="#home">
            <i className="bi bi-house-heart"></i> Furni<span>Home</span>
            <small>LIVE BEAUTIFULLY</small>
          </a>
          <button className="navbar-toggler" type="button" aria-controls="mainMenu"
            aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(o => !o)}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="mainMenu">
            <ul className="navbar-nav mx-auto">
              {[['home', 'Home'], ['categories', 'Categories'], ['products', 'Shop'], ['about', 'Our Story'], ['contact', 'Contact']].map(([id, label]) => (
                <li className="nav-item" key={id}><a className="nav-link" href={`#${id}`} onClick={close}>{label}</a></li>
              ))}
            </ul>
            <div className="nav-actions">
              <button className="icon-btn" aria-label="Search products" onClick={() => { onToggleSearch(); close(); }}>
                <i className="bi bi-search"></i>
              </button>
              <button className="icon-btn" aria-label="View wishlist" onClick={() => { onWishlist(); close(); }}>
                <i className="bi bi-heart"></i><span className="count">{wishlist.length}</span>
              </button>
              <button className="icon-btn" aria-label="View cart" onClick={() => { onOpenCart(); close(); }}>
                <i className="bi bi-bag"></i><span className="count">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
