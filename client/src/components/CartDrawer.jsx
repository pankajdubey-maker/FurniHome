import { useStore } from '../context/StoreContext.jsx';
import { money, imageOf } from '../utils/format.js';

export default function CartDrawer({ open, onClose, onCheckout, message }) {
  const { cart, cartCount, cartTotal, removeFromCart, changeQty } = useStore();
  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose}></div>
      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer-header">
          <h2>Your Bag <span>({cartCount})</span></h2>
          <button className="icon-btn" aria-label="Close cart" onClick={onClose}><i className="bi bi-x-lg"></i></button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty"><i className="bi bi-bag fs-2"></i><p>Your bag is waiting for something beautiful.</p></div>
          ) : cart.map(i => (
            <div className="cart-item" key={i.id}>
              <img src={imageOf(i)} alt={i.name} />
              <div>
                <h3>{i.name}</h3>
                <p>{money(i.price)} each</p>
                <div className="qty-controls">
                  <button type="button" aria-label={`Decrease quantity of ${i.name}`} onClick={() => changeQty(i.id, -1)}>−</button>
                  <span>{i.quantity}</span>
                  <button type="button" aria-label={`Increase quantity of ${i.name}`} onClick={() => changeQty(i.id, 1)}>+</button>
                </div>
                <button type="button" className="remove-line" onClick={() => removeFromCart(i.id)}>Remove</button>
              </div>
              <strong>{money(i.price * i.quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="cart-footer">
          <div className="cart-total"><span>Subtotal</span><strong>{money(cartTotal)}</strong></div>
          <p>Delivery and taxes calculated at checkout.</p>
          <button className="btn btn-gold w-100" onClick={onCheckout}>Continue to Checkout</button>
          <p className="small mt-2" aria-live="polite">{message}</p>
        </div>
      </aside>
    </>
  );
}
