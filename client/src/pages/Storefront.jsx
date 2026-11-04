import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import Navbar from '../components/Navbar.jsx';
import SearchPanel from '../components/SearchPanel.jsx';
import Hero from '../components/Hero.jsx';
import TrustStrip from '../components/TrustStrip.jsx';
import Categories from '../components/Categories.jsx';
import Products from '../components/Products.jsx';
import { Story, Benefits, Promo } from '../components/StoryAndPromo.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Footer from '../components/Footer.jsx';
import CartDrawer from '../components/CartDrawer.jsx';
import ProductModal from '../components/ProductModal.jsx';
import CheckoutModal from '../components/CheckoutModal.jsx';
import Whatsapp from '../components/Whatsapp.jsx';

const scrollToProducts = () => setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 0);

export default function Storefront() {
  const { status, error, cart, toast, toastText } = useStore();

  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [productId, setProductId] = useState(null);
  const [cartMessage, setCartMessage] = useState('');

  const closeAll = () => { setCartOpen(false); setProductId(null); setCheckoutOpen(false); };

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && closeAll();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen || productId || checkoutOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, productId, checkoutOpen]);

  const applyFilter = f => { setFilter(f); setWishlistOnly(false); scrollToProducts(); };
  const runSearch = term => { setSearch(term); setFilter('All'); setWishlistOnly(false); scrollToProducts(); };
  const showWishlist = () => { setWishlistOnly(true); setFilter('All'); setSearch(''); setResetKey(k => k + 1); scrollToProducts(); };
  const viewAll = () => { setWishlistOnly(false); setSearch(''); setFilter('All'); setResetKey(k => k + 1); };

  const startCheckout = () => {
    if (!cart.length) { setCartMessage('Your bag is empty. Add a product before checkout.'); toast('Your bag is empty.'); return; }
    setCartMessage(''); setCartOpen(false); setCheckoutOpen(true);
  };

  if (status === 'loading') return <div className="container py-5 text-center">Loading FurniHome…</div>;
  if (status === 'error') {
    return (
      <div className="container py-5 text-center">
        <h1 className="h4">We couldn’t load the store.</h1>
        <p className="text-muted">{error}</p>
        <button className="btn btn-gold" onClick={() => location.reload()}>Try again</button>
      </div>
    );
  }

  return (
    <>
      <Navbar onToggleSearch={() => setSearchOpen(o => !o)} onWishlist={showWishlist} onOpenCart={() => setCartOpen(true)} />
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} onSearch={runSearch} resetKey={resetKey} />
      <main>
        <Hero />
        <TrustStrip />
        <Categories onPick={applyFilter} />
        <Products filter={filter} search={search} wishlistOnly={wishlistOnly}
          onFilter={applyFilter} onViewAll={viewAll} onOpen={setProductId} />
        <Story />
        <Benefits />
        <Promo />
        <Newsletter />
      </main>
      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={startCheckout} message={cartMessage} />
      <Whatsapp />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)}
        onDone={() => { setCheckoutOpen(false); toast('Thank you! Your demo order is confirmed.'); }} />
      <ProductModal productId={productId} onClose={() => setProductId(null)}
        onAdded={() => { setProductId(null); setCartOpen(true); }} />
      <div className={`toast-message ${toastText ? 'show' : ''}`} role="status" aria-live="polite">{toastText}</div>
    </>
  );
}
