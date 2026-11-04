import { useEffect } from 'react';

// Bootstrap-styled modal without Bootstrap's JavaScript.
export default function Modal({ title, onClose, children, footer }) {
  useEffect(() => {
    document.body.classList.add('modal-open');
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <>
      <div className="modal-backdrop show"></div>
      <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true"
        onMouseDown={e => e.target === e.currentTarget && onClose()}>
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content rounded-0">
            <div className="modal-header">
              <h2 className="modal-title h5" style={{ fontFamily: 'var(--heading)' }}>{title}</h2>
              <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
            </div>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
