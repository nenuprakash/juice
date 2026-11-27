import { useEffect, useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function QuickViewModal() {
  const { quickViewJuice, setQuickViewJuice, addToCart, showToast } = useStore();
  const [size, setSize] = useState('250ml');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSize('250ml');
    setQty(1);
  }, [quickViewJuice]);

  if (!quickViewJuice) return null;

  const isBundle = quickViewJuice.category === 'bundles';
  const unitPrice = quickViewJuice.price + (!isBundle && size === '500ml' ? 3.5 : 0);
  const totalDisplay = (unitPrice * qty).toFixed(2);

  const handleAdd = () => {
    const variant = isBundle ? 'Curated Pack' : size;
    addToCart({
      key: `${quickViewJuice.id}-${variant}`,
      id: quickViewJuice.id,
      name: quickViewJuice.name,
      variant,
      price: unitPrice,
      image: quickViewJuice.image,
      qty
    });
    showToast(`Added ${qty}x ${quickViewJuice.name} to your bag`);
    setQuickViewJuice(null);
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setQuickViewJuice(null);
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-label={quickViewJuice.name}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setQuickViewJuice(null)}
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div
          style={{
            background: '#F6F3EC',
            padding: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={quickViewJuice.image}
            alt={quickViewJuice.name}
            style={{ borderRadius: '1.25rem', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }}
          />
        </div>

        <div style={{ padding: '2rem' }}>
          <span
            style={{
              display: 'inline-block',
              background: quickViewJuice.color,
              color: '#fff',
              fontSize: '0.74rem',
              fontWeight: 700,
              padding: '0.28rem 0.75rem',
              borderRadius: '999px',
              marginBottom: '0.55rem'
            }}
          >
            {quickViewJuice.categoryLabel}
          </span>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '0.45rem' }}>{quickViewJuice.name}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 1rem' }}>
            {quickViewJuice.description}
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Cold-Pressed Ingredients
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {quickViewJuice.ingredients.map((ing) => (
                <span key={ing} className="ingredient-chip">{ing}</span>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              background: 'var(--bg-cream)',
              borderRadius: '1rem',
              padding: '0.85rem',
              textAlign: 'center',
              marginBottom: '1.25rem'
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{quickViewJuice.calories}</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Calories</div>
            </div>
            <div style={{ borderLeft: '1px solid var(--border-soft)', borderRight: '1px solid var(--border-soft)' }}>
              <div style={{ fontWeight: 700 }}>{quickViewJuice.vitC}</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Vitamin C</div>
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{quickViewJuice.sugar}</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Fruit Sugar</div>
            </div>
          </div>

          {!isBundle && (
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                Bottle Size
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  type="button"
                  className={`filter-pill ${size === '250ml' ? 'active' : ''}`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setSize('250ml')}
                >
                  250ml Standard
                </button>
                <button
                  type="button"
                  className={`filter-pill ${size === '500ml' ? 'active' : ''}`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setSize('500ml')}
                >
                  500ml (+$3.50)
                </button>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid var(--border-soft)',
                borderRadius: '999px',
                padding: '0.35rem 0.5rem',
                gap: '0.75rem'
              }}
            >
              <button
                type="button"
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex' }}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <strong style={{ minWidth: 18, textAlign: 'center' }}>{qty}</strong>
              <button
                type="button"
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex' }}
                onClick={() => setQty((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="btn-primary-citrus"
              style={{ flex: 1, padding: '0.75rem 1.2rem' }}
              onClick={handleAdd}
            >
              Add to Bag &middot; ${totalDisplay}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
