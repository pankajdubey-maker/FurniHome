import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { api } from '../api.js';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const read = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } };

export function StoreProvider({ children }) {
  const [content, setContent] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [error, setError] = useState('');

  // Cart and wishlist stay in the visitor's browser until checkout.
  const [cart, setCart] = useState(() => read('furnihomeCart', []));
  const [wishlist, setWishlist] = useState(() => read('furnihomeWishlist', []));

  const [toastText, setToastText] = useState('');
  const timer = useRef();

  useEffect(() => {
    Promise.all([api.get('/content'), api.get('/categories'), api.get('/products')])
      .then(([c, cats, prods]) => { setContent(c); setCategories(cats); setProducts(prods); setStatus('ready'); })
      .catch(e => { setError(e.message); setStatus('error'); });
  }, []);

  useEffect(() => write('furnihomeCart', cart), [cart]);
  useEffect(() => write('furnihomeWishlist', wishlist), [wishlist]);

  const toast = useCallback(message => {
    setToastText(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastText(''), 2500);
  }, []);

  const addToCart = product => {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) return prev.map(i => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }];
    });
    toast(`${product.name} added to your bag.`);
  };
  // Change one product's quantity by +1 / -1 (removes the line when it reaches 0).
  const changeQty = (id, delta) => setCart(prev => prev
    .map(i => (i.id === id ? { ...i, quantity: Math.min(i.quantity + delta, 20) } : i))
    .filter(i => i.quantity > 0));
  const removeFromCart = id => { setCart(prev => prev.filter(i => i.id !== id)); toast('Item removed from your bag.'); };
  const clearCart = () => setCart([]);
  const toggleWishlist = id => setWishlist(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <StoreContext.Provider value={{
      content, categories, products, status, error,
      cart, cartCount, cartTotal, addToCart, removeFromCart, changeQty, clearCart,
      wishlist, toggleWishlist, toast, toastText
    }}>
      {children}
    </StoreContext.Provider>
  );
}
