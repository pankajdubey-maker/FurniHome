import { imageOf, money } from '../utils/format.js';

export function CategoryList({ items, onAdd, onEdit, onDelete }) {
  return (
    <section className="admin-card mb-4">
      <div className="d-flex justify-content-between flex-wrap gap-2 align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1" style={{ fontFamily: 'var(--heading)' }}>Manage categories</h2>
          <p className="admin-muted mb-0">Add, edit, replace images, or remove categories.</p>
        </div>
        <button className="btn admin-gold" onClick={onAdd}><i className="bi bi-plus-lg me-1"></i> Add category</button>
      </div>
      <div className="row g-3">
        {items.length === 0 && <div className="col-12 admin-muted">No categories yet. Add your first category.</div>}
        {items.map(c => (
          <div className="col-sm-6 col-xl-4" key={c.id}>
            <article className="admin-item">
              <img src={c.image} alt={c.name} />
              <h3>{c.name}</h3>
              <div className="admin-muted mb-3">Filter: {c.filter}<br />{c.description}</div>
              <div className="admin-item-actions">
                <button className="btn btn-sm btn-outline-dark" onClick={() => onEdit(c)}><i className="bi bi-pencil me-1"></i>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(c)}><i className="bi bi-trash me-1"></i>Delete</button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductList({ items, onAdd, onEdit, onDelete }) {
  return (
    <section className="admin-card mb-4">
      <div className="d-flex justify-content-between flex-wrap gap-2 align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1" style={{ fontFamily: 'var(--heading)' }}>Manage products</h2>
          <p className="admin-muted mb-0">Product content, price, size, material, image and details.</p>
        </div>
        <button className="btn admin-gold" onClick={onAdd}><i className="bi bi-plus-lg me-1"></i> Add product</button>
      </div>
      <div className="row g-3">
        {items.length === 0 && <div className="col-12 admin-muted">No products yet. Add your first product.</div>}
        {items.map(p => (
          <div className="col-sm-6 col-xl-4" key={p.id}>
            <article className="admin-item">
              <img src={imageOf(p)} alt={p.name} />
              <h3>{p.name}</h3>
              <div className="fw-bold mb-1">
                {money(p.price)} {p.oldPrice > 0 && <small className="text-secondary text-decoration-line-through fw-normal">{money(p.oldPrice)}</small>}
              </div>
              <div className="admin-muted mb-3">{p.category} · {p.size || 'Size not set'}</div>
              <div className="admin-item-actions">
                <button className="btn btn-sm btn-outline-dark" onClick={() => onEdit(p)}><i className="bi bi-pencil me-1"></i>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(p)}><i className="bi bi-trash me-1"></i>Delete</button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
