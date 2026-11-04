import { useEffect, useState } from 'react';
import { api } from '../api.js';

const FIELDS = ['heroEyebrow', 'heroLine1', 'heroLine2', 'heroDescription', 'heroButton1', 'heroButton2'];

export default function HeroPanel({ content, onSaved }) {
  const [form, setForm] = useState(() => Object.fromEntries(FIELDS.map(f => [f, content[f] || ''])));
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(content.bannerImage);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  useEffect(() => () => { if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview); }, [preview]);

  const pickFile = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { setStatus('Please select an image file.'); e.target.value = ''; return; }
    if (f.size > 4 * 1024 * 1024) { setStatus('Choose an image smaller than 4 MB.'); e.target.value = ''; return; }
    setFile(f); setPreview(URL.createObjectURL(f)); setStatus('');
  };

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setStatus('');
    const fd = new FormData();
    FIELDS.forEach(f => fd.append(f, form[f].trim()));
    if (file) fd.append('image', file);
    try {
      const saved = await api.put('/content', fd);
      onSaved(saved); setFile(null); setPreview(saved.bannerImage); setStatus('Hero saved. The storefront is updated.');
    } catch (err) { setStatus(err.message); }
    finally { setBusy(false); }
  };

  return (
    <section className="admin-card mb-4">
      <h2 className="h4" style={{ fontFamily: 'var(--heading)' }}>Homepage hero content</h2>
      <p className="admin-muted">Change the banner image and all hero copy without editing code.</p>
      <form onSubmit={submit}>
        <div className="row g-3">
          <div className="col-lg-5">
            <img className="admin-preview mb-2" alt="Hero preview" src={preview} />
            <label className="admin-label mb-1" htmlFor="bannerFile">Banner image</label>
            <input className="form-control admin-input" id="bannerFile" type="file" accept="image/*" onChange={pickFile} />
            <div className="admin-muted mt-1">Select an image to replace the banner.</div>
          </div>
          <div className="col-lg-7">
            <label className="admin-label mb-1" htmlFor="heroEyebrow">Eyebrow text</label>
            <input className="form-control admin-input mb-3" id="heroEyebrow" maxLength={100} value={form.heroEyebrow} onChange={set('heroEyebrow')} />
            <label className="admin-label mb-1" htmlFor="heroLine1">Main heading line</label>
            <input className="form-control admin-input mb-3" id="heroLine1" maxLength={100} required value={form.heroLine1} onChange={set('heroLine1')} />
            <label className="admin-label mb-1" htmlFor="heroLine2">Highlighted heading line</label>
            <input className="form-control admin-input mb-3" id="heroLine2" maxLength={100} required value={form.heroLine2} onChange={set('heroLine2')} />
            <label className="admin-label mb-1" htmlFor="heroDescription">Description</label>
            <textarea className="form-control admin-input mb-3" id="heroDescription" rows={2} maxLength={300} required value={form.heroDescription} onChange={set('heroDescription')} />
            <div className="row g-3">
              <div className="col-md-6">
                <label className="admin-label mb-1" htmlFor="heroButton1">Primary button</label>
                <input className="form-control admin-input" id="heroButton1" maxLength={50} value={form.heroButton1} onChange={set('heroButton1')} />
              </div>
              <div className="col-md-6">
                <label className="admin-label mb-1" htmlFor="heroButton2">Secondary button</label>
                <input className="form-control admin-input" id="heroButton2" maxLength={50} value={form.heroButton2} onChange={set('heroButton2')} />
              </div>
            </div>
          </div>
        </div>
        <button className="btn admin-gold mt-4" type="submit" disabled={busy}><i className="bi bi-check2 me-1"></i> Save hero changes</button>
        <span className="admin-muted ms-3" aria-live="polite">{status}</span>
      </form>
    </section>
  );
}
