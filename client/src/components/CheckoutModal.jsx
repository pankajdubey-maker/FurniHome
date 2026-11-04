import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { api } from '../api.js';
import { money } from '../utils/format.js';
import DemoQr from './DemoQr.jsx';

const EMPTY = { name: '', phone: '', address: '' };

export default function CheckoutModal({ open, onClose, onDone }) {
  const { cart, cartTotal, clearCart } = useStore();
  const [customer, setCustomer] = useState(EMPTY);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(null);

  useEffect(() => { if (open) { setStatus(''); setSuccess(null); } }, [open]);
  const set = k => e => setCustomer(c => ({ ...c, [k]: e.target.value }));

  const confirm = async e => {
    e.preventDefault();
    if (!cart.length) return;
    setBusy(true); setStatus('');
    try {
      const order = await api.post('/orders', {
        customer,
        items: cart.map(i => ({ productId: i.id, quantity: i.quantity }))
      });
      setSuccess(order); clearCart(); setCustomer(EMPTY);
    } catch (err) { setStatus(err.message); }
    finally { setBusy(false); }
  };

  return (
    <div className={`checkout-modal ${open ? 'show' : ''}`} aria-hidden={!open}>
      <div className="checkout-backdrop" onClick={onClose}></div>
      <section className="checkout-panel" role="dialog" aria-modal="true" aria-labelledby="checkoutTitle">
        <button className="checkout-close" type="button" aria-label="Close checkout" onClick={onClose}>×</button>
        <span className="eyebrow dark-eyebrow">SECURE-STYLE DEMO CHECKOUT</span>
        <h2 id="checkoutTitle">Complete your order</h2>
        <p className="checkout-demo-note">Prototype only — no real payment will be collected.</p>

        {!success && (
          <form className="checkout-layout" onSubmit={confirm}>
            <div>
              <h3>Order summary</h3>
              <div className="checkout-order-items">
                {cart.map(i => (
                  <div className="checkout-order-row" key={i.id}>
                    <div><strong>{i.name}</strong><br /><span>Qty {i.quantity} × {money(i.price)}</span></div>
                    <strong>{money(i.price * i.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="checkout-grand-total"><span>Total amount</span><strong>{money(cartTotal)}</strong></div>

              <h3 className="mt-4">Delivery details</h3>
              <input className="form-control mb-2" placeholder="Full name" required maxLength={100} value={customer.name} onChange={set('name')} />
              <input className="form-control mb-2" placeholder="Phone number" type="tel" required maxLength={20} value={customer.phone} onChange={set('phone')} />
              <textarea className="form-control" placeholder="Delivery address" rows={3} required maxLength={400} value={customer.address} onChange={set('address')} />
            </div>
            <div className="checkout-payment-card">
              <h3>Scan demo QR</h3>
              <div className="demo-qr-wrap">{open && <DemoQr />}</div>
              <p className="small text-center mb-3">Illustrative QR only. It does not initiate a payment.</p>
              <h4>Dummy bank details</h4>
              <dl className="demo-bank-details">
                <div><dt>Account holder</dt><dd>FurniHome Demo Store</dd></div>
                <div><dt>Bank</dt><dd>Prototype Demo Bank</dd></div>
                <div><dt>Account number</dt><dd>000123456789</dd></div>
                <div><dt>IFSC</dt><dd>DEMO0000123</dd></div>
                <div><dt>UPI ID</dt><dd>furnihome-demo@example</dd></div>
              </dl>
              <button className="btn btn-gold w-100" type="submit" disabled={busy || !cart.length}>
                {busy ? 'Placing order…' : 'Confirm Demo Payment'}
              </button>
              <p className="small mt-3 mb-0 text-danger" aria-live="polite">{status}</p>
            </div>
          </form>
        )}

        {success && (
          <div className="payment-success">
            <i className="bi bi-check-circle-fill"></i>
            <h3>Demo payment successful!</h3>
            <p>Order {success.orderId} confirmed for {money(success.total)}. No real payment was taken.</p>
            <button type="button" className="btn btn-gold" onClick={onDone}>Continue shopping</button>
          </div>
        )}
      </section>
    </div>
  );
}
