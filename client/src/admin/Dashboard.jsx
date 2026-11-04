import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import HeroPanel from './HeroPanel.jsx';
import { CategoryList, ProductList } from './ItemList.jsx';
import EditorModal from './EditorModal.jsx';
import OrdersPanel from './OrdersPanel.jsx';
import DataPanel from './DataPanel.jsx';

const TABS = [['hero', 'Hero Banner'], ['categories', 'Categories'], ['products', 'Products'], ['orders', 'Orders'], ['data', 'Data Tools']];

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const [tab, setTab] = useState('hero');
  const [content, setContent] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [editor, setEditor] = useState(null); // { type, item }
  const [heroKey, setHeroKey] = useState(0);

  const load = useCallback(async () => {
    try {
      const [c, cats, prods, ords] = await Promise.all([api.get('/content'), api.get('/categories'), api.get('/products'), api.get('/orders')]);
      setContent(c); setCategories(cats); setProducts(prods); setOrders(ords); setHeroKey(k => k + 1); setError('');
    } catch (err) {
      if (err.status === 401) logout(); else setError(err.message);
    }
  }, [logout]);

  useEffect(() => { load(); }, [load]);

  const upsert = (list, item) => (list.some(x => x.id === item.id) ? list.map(x => (x.id === item.id ? item : x)) : [...list, item]);

  const onSaved = (type, saved) => {
    (type === 'product' ? setProducts : setCategories)(list => upsert(list, saved));
    setEditor(null);
  };

  const remove = async (type, item) => {
    const msg = type === 'product'
      ? `Delete product “${item.name}”?`
      : `Delete category “${item.name}”? Products using its filter will remain but may not appear in a category tile.`;
    if (!confirm(msg)) return;
    try {
      await api.del(`/${type === 'product' ? 'products' : 'categories'}/${item.id}`);
      (type === 'product' ? setProducts : setCategories)(list => list.filter(x => x.id !== item.id));
    } catch (err) { alert(err.message); }
  };

  return (
    <section>
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <span className="eyebrow dark-eyebrow">STORE CONTROL</span>
          <h1 className="admin-heading mb-1">Admin Dashboard</h1>
          <p className="admin-muted mb-0">Signed in as <strong>{admin.name}</strong> · Changes are saved to the database and go live immediately.</p>
        </div>
        <button className="btn btn-outline-dark" onClick={logout}><i className="bi bi-box-arrow-right me-1"></i> Sign out</button>
      </div>

      {error && <div className="alert alert-danger rounded-0 small">{error}</div>}

      <div className="row g-3 mb-4">
        {[['Products', products.length], ['Categories', categories.length], ['Orders', orders.length]].map(([label, n]) => (
          <div className="col-6 col-lg-3" key={label}><div className="admin-stat"><span className="admin-muted">{label}</span><strong>{n}</strong></div></div>
        ))}
        <div className="col-6 col-lg-3"><div className="admin-stat"><span className="admin-muted">Mode</span><strong style={{ fontSize: 18 }}>Live</strong></div></div>
      </div>

      <div className="admin-tabs mb-4">
        {TABS.map(([id, label]) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {!content ? <p className="admin-muted">Loading…</p> : (
        <>
          {tab === 'hero' && <HeroPanel key={heroKey} content={content} onSaved={setContent} />}
          {tab === 'categories' && (
            <CategoryList items={categories} onAdd={() => setEditor({ type: 'category' })}
              onEdit={item => setEditor({ type: 'category', item })} onDelete={item => remove('category', item)} />
          )}
          {tab === 'products' && (
            <ProductList items={products} onAdd={() => setEditor({ type: 'product' })}
              onEdit={item => setEditor({ type: 'product', item })} onDelete={item => remove('product', item)} />
          )}
          {tab === 'orders' && <OrdersPanel orders={orders} onUpdated={o => setOrders(list => list.map(x => (x.id === o.id ? o : x)))} />}
          {tab === 'data' && <DataPanel onReset={load} />}
        </>
      )}

      {editor && (
        <EditorModal type={editor.type} item={editor.item} categories={categories}
          onClose={() => setEditor(null)} onSaved={onSaved} />
      )}
    </section>
  );
}
