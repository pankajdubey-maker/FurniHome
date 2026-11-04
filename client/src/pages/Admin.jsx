import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthView from '../admin/AuthView.jsx';
import Dashboard from '../admin/Dashboard.jsx';

export default function Admin() {
  const { admin, ready } = useAuth();

  useEffect(() => {
    document.title = 'FurniHome | Admin Studio';
    document.body.classList.add('admin-body');
    return () => { document.body.classList.remove('admin-body'); document.title = 'FurniHome | Premium Furniture'; };
  }, []);

  return (
    <>
      <header className="admin-top">
        <div className="container admin-wrap d-flex align-items-center justify-content-between gap-3">
          <Link className="admin-brand text-decoration-none" to="/">
            <i className="bi bi-house-heart me-2"></i>Furni<span>Home</span>
            <small className="d-block text-white-50" style={{ font: '11px var(--body)', letterSpacing: '.15em' }}>ADMIN STUDIO</small>
          </Link>
          <Link to="/" className="btn btn-outline-light btn-sm"><i className="bi bi-arrow-up-right-square me-1"></i> View Store</Link>
        </div>
      </header>
      <main className="container admin-wrap py-4 py-lg-5">
        {!ready ? <p className="admin-muted">Loading…</p> : admin ? <Dashboard /> : <AuthView />}
      </main>
    </>
  );
}
