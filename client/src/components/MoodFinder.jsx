import { useEffect, useState } from 'react';
import { Zap, Leaf, Sparkles, Sun, ChevronRight } from 'lucide-react';
import { juiceryApi } from '../api/juiceryApi';
import { useStore } from '../context/StoreContext';

const ICONS = {
  zap: Zap,
  leaf: Leaf,
  sparkles: Sparkles,
  sun: Sun
};

export default function MoodFinder() {
  const [moods, setMoods] = useState([]);
  const [selectedKey, setSelectedKey] = useState('focus');
  const { addToCart, setQuickViewJuice, showToast } = useStore();

  useEffect(() => {
    juiceryApi
      .getMoods()
      .then((data) => {
        if (Array.isArray(data.moods) && data.moods.length > 0) {
          setMoods(data.moods);
          setSelectedKey(data.moods[0].key);
        }
      })
      .catch(() => {});
  }, []);

  const activeMood = moods.find((m) => m.key === selectedKey) || moods[0];

  const handleAdd = (juice) => {
    if (!juice) return;
    addToCart({
      key: `${juice.id}-250ml`,
      id: juice.id,
      name: juice.name,
      variant: '250ml',
      price: juice.price,
      image: juice.image,
      qty: 1
    });
    showToast(`Added ${juice.name} to your chilled bag`);
  };

  return (
    <section className="section-pad bg-botanical" id="mood-finder">
      <div className="container mood-grid">
        <div>
          <span className="section-tag light">Personalized Pairing</span>
          <h2 className="section-title" style={{ color: '#fff' }}>
            What Does Your Body Crave Today?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.68)', marginTop: '0.8rem' }}>
            Select your wellness goal and our Node.js pairing engine matches you with today&apos;s ideal cold-pressed elixir.
          </p>

          <div className="mood-options">
            {moods.map((mood) => {
              const Icon = ICONS[mood.icon] || Sparkles;
              const isActive = mood.key === selectedKey;
              return (
                <button
                  key={mood.key}
                  type="button"
                  className={`mood-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedKey(mood.key)}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Icon size={18} />
                    <span>
                      <strong style={{ display: 'block', fontSize: '0.96rem' }}>{mood.title}</strong>
                      <small style={{ opacity: 0.78 }}>{mood.subtitle}</small>
                    </span>
                  </span>
                  <ChevronRight size={18} />
                </button>
              );
            })}
          </div>
        </div>

        {activeMood?.juice && (
          <div className="mood-result-card">
            <img
              src={activeMood.juice.image}
              alt={activeMood.juice.name}
              className="mood-result-img"
            />
            <div>
              <span
                style={{
                  display: 'inline-block',
                  background: 'var(--mango-gold)',
                  color: 'var(--forest-deep)',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  padding: '0.28rem 0.75rem',
                  borderRadius: '999px',
                  marginBottom: '0.75rem'
                }}
              >
                {activeMood.timing}
              </span>
              <h3 style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '0.45rem' }}>
                {activeMood.juice.name}
              </h3>
              <p style={{ color: 'var(--lime-zest)', fontWeight: 600, fontSize: '0.92rem', margin: '0 0 0.6rem' }}>
                {activeMood.headline}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.88rem', margin: '0 0 1.4rem' }}>
                {activeMood.benefit}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn-primary-citrus"
                  style={{ padding: '0.72rem 1.3rem', fontSize: '0.88rem' }}
                  onClick={() => handleAdd(activeMood.juice)}
                >
                  Add {activeMood.juice.name} &middot; ${activeMood.juice.price.toFixed(2)}
                </button>
                <button
                  type="button"
                  className="btn-outline-pill"
                  style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                  onClick={() => setQuickViewJuice(activeMood.juice)}
                >
                  View Nutrition
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
