import { useState } from 'react';
import { api } from '../api.js';

export default function DataPanel({ onReset }) {
  const [status, setStatus] = useState('');

  const exportData = async () => {
    try {
      const data = await api.get('/admin/export');
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url; a.download = 'furnihome-backup.json'; a.click();
      URL.revokeObjectURL(url);
      setStatus('JSON backup exported.');
    } catch (err) { setStatus(err.message); }
  };

  const reset = async () => {
    if (!confirm('Reset hero, categories and products to the starter content? Orders are kept. This cannot be undone unless you exported a backup.')) return;
    try { await api.post('/admin/reset'); await onReset(); setStatus('Starter content restored.'); }
    catch (err) { setStatus(err.message); }
  };

  return (
    <section className="admin-card">
      <h2 className="h4" style={{ fontFamily: 'var(--heading)' }}>Data tools</h2>
      <p className="admin-muted">Export current content as a JSON backup or restore the original starter content.</p>
      <div className="d-flex flex-wrap gap-2">
        <button className="btn btn-outline-dark" onClick={exportData}><i className="bi bi-download me-1"></i> Export JSON backup</button>
        <button className="btn btn-outline-danger" onClick={reset}><i className="bi bi-arrow-counterclockwise me-1"></i> Reset to starter content</button>
      </div>
      <div className="admin-muted mt-3" aria-live="polite">{status}</div>
    </section>
  );
}
