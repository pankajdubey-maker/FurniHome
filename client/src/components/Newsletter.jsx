import { useState } from 'react';
import { api } from '../api.js';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try { setMessage((await api.post('/newsletter', { email })).message); setEmail(''); }
    catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  };

  return (
    <section className="newsletter-section" id="contact">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="eyebrow dark-eyebrow">NOTES FOR YOUR HOME</span>
            <h2>Good things, <em>delivered.</em></h2>
            <p>Sign up for new collections, styling inspiration and special offers.</p>
          </div>
          <div className="col-lg-6">
            <form className="newsletter-form" onSubmit={submit}>
              <label htmlFor="emailInput" className="visually-hidden">Email address</label>
              <input type="email" id="emailInput" className="form-control" placeholder="Your email address"
                required value={email} onChange={e => setEmail(e.target.value)} />
              <button type="submit" className="btn btn-gold" disabled={busy}>Subscribe <i className="bi bi-arrow-right"></i></button>
            </form>
            <p className="form-message" aria-live="polite">{message}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
