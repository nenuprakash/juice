import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function PromoBar() {
  const [visible, setVisible] = useState(true);
  const { showToast } = useStore();

  if (!visible) return null;

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText('FRESH15').catch(() => {});
    }
    showToast('Copied code FRESH15 — apply it in your chilled bag!');
  };

  return (
    <div className="promo-bar">
      <div className="container promo-bar-inner">
        <span className="promo-dot" />
        <span>
          Cold-pressed daily at 5 AM &middot; Use code{' '}
          <button type="button" className="btn-copy-code" onClick={handleCopy}>
            FRESH15
          </button>{' '}
          for 15% off &middot; Free chilled delivery over $45
        </span>
      </div>
      <button
        type="button"
        className="promo-close"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
      >
        <X size={15} />
      </button>
    </div>
  );
}
