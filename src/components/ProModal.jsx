import { useEffect } from 'react';

export function ProModal({ open, title = 'Invalid Search Query', message, hint, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => {
      if (event.key === 'Escape' || event.key === 'Enter') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="promodal-backdrop" onClick={onClose}>
      <div
        className="promodal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promodal-title"
        onClick={event => event.stopPropagation()}
      >
        <div className="promodal-top">
          <div className="promodal-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <div className="promodal-titles">
            <h3 id="promodal-title">{title}</h3>
            <span>LUXA Explorer · Search</span>
          </div>
          <button type="button" className="promodal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <p className="promodal-msg">{message}</p>

        {hint && (
          <div className="promodal-examples">
            <div className="promodal-ex-label">Supported formats:</div>
            <div className="promodal-chips">
              {hint.map((item, index) => (
                <code key={index} className="promodal-chip">{item}</code>
              ))}
            </div>
          </div>
        )}

        <div className="promodal-actions">
          <button type="button" className="promodal-btn" onClick={onClose}>Got it</button>
        </div>
      </div>
    </div>
  );
}
