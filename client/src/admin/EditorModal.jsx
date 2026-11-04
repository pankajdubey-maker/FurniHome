import { useState } from 'react';
import Modal from './Modal.jsx';
import { api } from '../api.js';

const PRODUCT_DEFAULTS = { name: '', category: '', price: '', oldPrice: '', size: '', material: '', badge: '', rating: 4.5, reviews: 0, description: '' };
const CATEGORY_DEFAULTS = { name: '', filter: '', description: '' };

export default function EditorModal({ type, item, categories, onClose, onSaved }) {
  const isProduct = type === 'product';
  const editing = !!item;
  const filters = [...new Set([...categories.map(c => c.filter), ...(item ? [item.category] : [])])];

  const [form, setForm] = useState(() => {
    const base = isProduct ? PRODUCT_DEFAULTS : CATEGORY_DEFAULTS;
    const merged = Object.fromEntries(Object.keys(base).map(k => [k, item?.[k] ?? base[k]]));
    if (isProduct && !merged.category) merged.category = filters[0] || '';
    return merged;
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const pickFile = e => {
    const f = e.target.files[0];
    if (!f) return setFile(null);
    if (!f.type.startsWith('image/')) { setError('Please select an image file.'); e.target.value = ''; return; }
    if (f.size > 4 * 1024 * 1024) { setError('Choose an image smaller than 4 MB.'); e.target.value = ''; return; }
    setError(''); setFile(f);
  };

  const submit = async e => {
    e.preventDefault();
    if (!isProduct && !editing && !file) { setError('Please choose an image for this category.'); return; }
    setBusy(true); setError('');
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append('image', file);
    const path = isProduct ? '/products' : '/categories';
    try {
      const saved = editing ? await api.put(`${path}/${item.id}`, fd) : await api.post(path, fd);
      onSaved(type, saved, editing);
    } catch (err) { setError(err.message); setBusy(false); }
  };

  const imageField = (
    <div className="col-12">
      <label className="admin-label mb-1">{isProduct ? 'Product image' : 'Category image'}</label>
      <input className="form-control admin-input" type="file" accept="image/*" onChange={pickFile} />
      <div className="admin-muted mt-1">
        {item?.image ? 'Current image is saved. Choose a new image to replace it.'
          : isProduct ? 'No image selected. You can choose an image or save with the default placeholder.'
          : 'Choose an image for this category.'}
      </div>
      {item?.image && (
        <div className="mt-2">
          <img src={item.image} alt="Current" style={{ display: 'block', width: 180, height: 120, objectFit: 'contain', border: '1px solid #ddd', padding: 4, borderRadius: 4 }} />
        </div>
      )}
    </div>
  );

  return (
    <Modal title={`${editing ? 'Edit' : 'Add'} ${isProduct ? 'product' : 'category'}`} onClose={onClose}>
      <form onSubmit={submit} id="editorForm">
        <div className="modal-body">
          <div className="row g-3">
            {isProduct ? (
              <>
                {imageField}
                <div className="col-md-8">
                  <label className="admin-label mb-1">Product name *</label>
                  <input className="form-control admin-input" required maxLength={100} value={form.name} onChange={set('name')} />
                </div>
                <div className="col-md-4">
                  <label className="admin-label mb-1">Category *</label>
                  <select className="form-select admin-input" required value={form.category} onChange={set('category')}>
                    {filters.length === 0 && <option value="">Add a category first</option>}
                    {filters.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Price (₹) *</label>
                  <input className="form-control admin-input" type="number" min="0" required value={form.price} onChange={set('price')} />
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Original price (₹)</label>
                  <input className="form-control admin-input" type="number" min="0" value={form.oldPrice} onChange={set('oldPrice')} />
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Size / dimensions</label>
                  <input className="form-control admin-input" maxLength={140} value={form.size} onChange={set('size')} />
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Material</label>
                  <input className="form-control admin-input" maxLength={140} value={form.material} onChange={set('material')} />
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Badge</label>
                  <input className="form-control admin-input" maxLength={30} value={form.badge} onChange={set('badge')} />
                </div>
                <div className="col-md-3">
                  <label className="admin-label mb-1">Rating</label>
                  <input className="form-control admin-input" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={set('rating')} />
                </div>
                <div className="col-md-3">
                  <label className="admin-label mb-1">Reviews</label>
                  <input className="form-control admin-input" type="number" min="0" value={form.reviews} onChange={set('reviews')} />
                </div>
                <div className="col-12">
                  <label className="admin-label mb-1">Description</label>
                  <textarea className="form-control admin-input" rows={3} maxLength={700} value={form.description} onChange={set('description')} />
                </div>
              </>
            ) : (
              <>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Category name *</label>
                  <input className="form-control admin-input" required maxLength={80} value={form.name} onChange={set('name')} />
                </div>
                <div className="col-md-6">
                  <label className="admin-label mb-1">Product filter value *</label>
                  <input className="form-control admin-input" required maxLength={40} value={form.filter} onChange={set('filter')} />
                  <div className="admin-muted">Products using this exact category filter appear under this category.</div>
                </div>
                <div className="col-12">
                  <label className="admin-label mb-1">Short description</label>
                  <textarea className="form-control admin-input" rows={2} maxLength={250} value={form.description} onChange={set('description')} />
                </div>
                {imageField}
              </>
            )}
          </div>
          {error && <div className="alert alert-danger rounded-0 small mt-3 mb-0">{error}</div>}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-outline-secondary rounded-0" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn admin-gold" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        </div>
      </form>
    </Modal>
  );
}
