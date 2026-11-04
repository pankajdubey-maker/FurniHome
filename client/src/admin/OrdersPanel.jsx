import { api } from '../api.js';
import { money } from '../utils/format.js';

const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersPanel({ orders, onUpdated }) {
  const change = async (order, status) => {
    try { onUpdated(await api.patch(`/orders/${order.id}`, { status })); }
    catch (err) { alert(err.message); }
  };

  return (
    <section className="admin-card mb-4">
      <h2 className="h4" style={{ fontFamily: 'var(--heading)' }}>Orders</h2>
      <p className="admin-muted">Orders placed through the demo checkout. No real payment is collected.</p>
      {orders.length === 0 ? <p className="admin-muted mb-0">No orders yet.</p> : (
        <div style={{ overflowX: 'auto' }}>
          <table className="table align-middle small">
            <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Placed</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td className="fw-bold">{o.orderId}</td>
                  <td>{o.customer.name}<br /><span className="text-secondary">{o.customer.phone}</span><br /><span className="text-secondary">{o.customer.address}</span></td>
                  <td>{o.items.map(i => `${i.name} × ${i.quantity}`).join(', ')}</td>
                  <td>{money(o.total)}</td>
                  <td>{new Date(o.createdAt).toLocaleString('en-IN')}</td>
                  <td>
                    <select className="form-select form-select-sm" value={o.status} onChange={e => change(o, e.target.value)}>
                      {STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
