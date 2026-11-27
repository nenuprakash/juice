import { useMemo, useState } from 'react';
import { Sparkles, RotateCcw, PlusCircle, X, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function BoxBuilder({ catalog }) {
  const [boxIds, setBoxIds] = useState([]);
  const { addToCart, setIsCartOpen, showToast } = useStore();

  const singleJuices = useMemo(
    () => catalog.filter((j) => j.category !== 'bundles'),
    [catalog]
  );

  const getJuice = (id) => singleJuices.find((j) => j.id === id);

  const handleAddSlot = (id) => {
    if (boxIds.length >= 6) {
      showToast('Your 6-pack tray is full! Remove a bottle or add it to your bag.');
      return;
    }
    setBoxIds((prev) => [...prev, id]);
  };

  const handleRemoveSlot = (index) => {
    setBoxIds((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleAutoFill = () => {
    if (singleJuices.length === 0) return;
    setBoxIds([
      'emerald-canopy',
      'emerald-canopy',
      'blood-orange-zing',
      'blood-orange-zing',
      'ruby-hibiscus',
      'golden-tropic'
    ]);
    showToast("Chef's balanced 6-pack loaded!");
  };

  const rawTotal = boxIds.reduce((sum, id) => sum + (getJuice(id)?.price || 0), 0);
  const discountedTotal = Number((rawTotal * 0.85).toFixed(2));

  const handleAddBoxToCart = () => {
    if (boxIds.length < 6) return;

    const counts = {};
    boxIds.forEach((id) => {
      const firstWord = getJuice(id)?.name.split(' ')[0] || id;
      counts[firstWord] = (counts[firstWord] || 0) + 1;
    });
    const summary = Object.entries(counts)
      .map(([k, v]) => `${v}x ${k}`)
      .join(', ');

    addToCart({
      key: `custom-6pack-${summary}`,
      id: 'custom-6pack',
      name: 'Custom 6-Pack Box (15% Off)',
      variant: summary,
      boxIds: [...boxIds],
      price: discountedTotal,
      image: '/images/hero-juice.jpg',
      qty: 1
    });

    setBoxIds([]);
    showToast('Custom 6-Pack added to your chilled bag!');
    setIsCartOpen(true);
  };

  return (
    <section className="section-pad bg-warm-sand" id="build-box">
      <div className="container">
        <div className="box-builder-shell">
          <div className="box-builder-grid">
            <div>
              <span className="section-tag">Interactive Bundle &middot; Save 15%</span>
              <h2 className="section-title">Build Your Custom 6-Pack</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.8rem' }}>
                Mix and match any 6 cold-pressed bottles for your week. Automatically unlocks{' '}
                <strong>15% bundle savings</strong> and complimentary chilled doorstep delivery.
              </p>

              <div className="box-picker-grid">
                {singleJuices.map((juice) => (
                  <button
                    key={juice.id}
                    type="button"
                    className="box-pick-btn"
                    onClick={() => handleAddSlot(juice.id)}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                      <span className="box-color-dot" style={{ backgroundColor: juice.color }} />
                      <span
                        style={{
                          fontSize: '0.86rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {juice.name}
                      </span>
                    </span>
                    <span
                      style={{
                        background: 'var(--forest-deep)',
                        color: '#fff',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.45rem'
                      }}
                    >
                      +
                    </span>
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <button type="button" className="btn-outline-pill" onClick={handleAutoFill}>
                  <Sparkles size={14} /> Chef&apos;s Mix (Auto-Fill)
                </button>
                <button
                  type="button"
                  className="btn-outline-pill"
                  onClick={() => setBoxIds([])}
                  disabled={boxIds.length === 0}
                >
                  <RotateCcw size={14} /> Clear Tray
                </button>
              </div>
            </div>

            <div className="tray-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                    Your Chilled 6-Pack Tray
                  </h4>
                  <small style={{ color: 'var(--text-muted)' }}>
                    {boxIds.length} of 6 bottles selected
                  </small>
                </div>
                <span
                  style={{
                    background: 'rgba(37, 165, 95, 0.14)',
                    color: '#198754',
                    borderRadius: '999px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.76rem',
                    fontWeight: 700
                  }}
                >
                  15% Bundle Discount
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${(boxIds.length / 6) * 100}%` }}
                />
              </div>

              <div className="tray-slots-grid">
                {Array.from({ length: 6 }).map((_, idx) => {
                  const id = boxIds[idx];
                  const juice = id ? getJuice(id) : null;
                  if (juice) {
                    return (
                      <div key={idx} className="tray-slot filled">
                        <button
                          type="button"
                          className="tray-remove-btn"
                          onClick={() => handleRemoveSlot(idx)}
                          aria-label={`Remove ${juice.name}`}
                        >
                          <X size={13} />
                        </button>
                        <img src={juice.image} alt={juice.name} />
                        <div
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            width: '100%',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {juice.name}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={idx} className="tray-slot">
                      <PlusCircle size={18} color="#8a968f" style={{ marginBottom: '0.25rem' }} />
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        Slot {idx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="tray-footer">
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Bundle Price (15% Off)
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.7rem', fontWeight: 700 }}>
                      ${boxIds.length > 0 ? discountedTotal.toFixed(2) : '0.00'}
                    </span>
                    {boxIds.length > 0 && (
                      <span
                        style={{
                          textDecoration: 'line-through',
                          color: 'var(--text-muted)',
                          fontSize: '0.9rem'
                        }}
                      >
                        ${rawTotal.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary-citrus"
                  disabled={boxIds.length < 6}
                  onClick={handleAddBoxToCart}
                >
                  Add 6-Pack to Bag <ShoppingBag size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
