import { useEffect, useRef, useState } from 'react';

export default function SearchPanel({ open, onClose, onSearch, resetKey }) {
  const [term, setTerm] = useState('');
  const input = useRef();

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { setTerm(''); }, [resetKey]); // cleared when "View Collection" / wishlist is used

  const run = () => onSearch(term.trim());

  return (
    <div className={`search-panel ${open ? 'open' : ''}`}>
      <div className="container d-flex gap-2 py-3">
        <input ref={input} type="search" className="form-control" placeholder="Search sofa, bed, wardrobe..."
          aria-label="Search products" value={term} onChange={e => setTerm(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && run()} />
        <button className="btn btn-gold" onClick={run}>Search</button>
        <button className="btn btn-outline-secondary" aria-label="Close search" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}
