import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthView() {
  const { login, register, canRegister } = useAuth();
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const activeTab = canRegister ? tab : 'login';

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setMessage('');
    try {
      if (activeTab === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  };

  return (
    <section className="auth-shell admin-card">
      <div className="text-center mb-4">
        <div className="eyebrow dark-eyebrow">FURNIHOME MANAGEMENT</div>
        <h1 className="admin-heading mt-2">Welcome back.</h1>
        <p className="admin-muted">Sign in to manage your storefront.</p>
      </div>

      {canRegister && (
        <div className="admin-tabs mb-4">
          <button type="button" className={activeTab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>Admin Login</button>
          <button type="button" className={activeTab === 'register' ? 'active' : ''} onClick={() => setTab('register')}>Create Admin</button>
        </div>
      )}

      <form onSubmit={submit}>
        {activeTab === 'register' && (
          <>
            <label className="admin-label mb-1" htmlFor="registerName">Admin name</label>
            <input className="form-control admin-input mb-3" id="registerName" required maxLength={60}
              placeholder="Your name" value={form.name} onChange={set('name')} />
          </>
        )}
        <label className="admin-label mb-1" htmlFor="authEmail">Email address</label>
        <input className="form-control admin-input mb-3" id="authEmail" type="email" required autoComplete="username"
          placeholder="admin@example.com" value={form.email} onChange={set('email')} />
        <label className="admin-label mb-1" htmlFor="authPassword">{activeTab === 'register' ? 'Create password' : 'Password'}</label>
        <input className="form-control admin-input mb-3" id="authPassword" type="password" required
          minLength={activeTab === 'register' ? 8 : undefined}
          autoComplete={activeTab === 'register' ? 'new-password' : 'current-password'}
          placeholder={activeTab === 'register' ? 'At least 8 characters' : 'Enter password'}
          value={form.password} onChange={set('password')} />
        <button className="btn admin-gold w-100" type="submit" disabled={busy}>
          {activeTab === 'register' ? 'Create admin' : 'Sign in'} <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </form>

      <div className="small mt-3 text-danger" aria-live="polite">{message}</div>
      <p className="auth-note mt-4 mb-0">
        <i className="bi bi-info-circle me-1"></i>
        {canRegister
          ? 'No admin exists yet. The first account you create becomes the store admin; after that, sign-up closes.'
          : 'Admin access only. Accounts are stored securely on the server.'}
      </p>
    </section>
  );
}
