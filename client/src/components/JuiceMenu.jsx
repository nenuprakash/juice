import { useEffect, useState } from 'react';
import { Search, Leaf, Sun, HeartPulse, Sparkles, Package, Eye, Plus, Check, CupSoda } from 'lucide-react';
import { juiceryApi } from '../api/juiceryApi';
import { useStore } from '../context/StoreContext';

const CATEGORIES = [
  { key: 'all', label: 'All Blends', icon: null },
  { key: 'greens', label: 'Detox Greens', icon: Leaf },
  { key: 'citrus', label: 'Citrus Boost', icon: Sun },
  { key: 'berry', label: 'Berry Glow', icon: HeartPulse },
  { key: 'tropical', label: 'Tropical', icon: Sparkles },
  { key: 'bundles', label: 'Cleanse Packs', icon: Package }
];

export default function JuiceMenu({ onCatalogLoaded }) {
  const [juices, setJuices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState('');

  const { addToCart, setQuickViewJuice, showToast } = useStore();

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await juiceryApi.getJuices({ category, search, sort });
        if (!active) return;
        setJuices(data.juices || []);
        setError('');
        if (category === 'all' && !search && sort === 'featured' && onCatalogLoaded) {
          onCatalogLoaded(data.juices || []);
        }
      } catch (err) {
        if (active) setError(err.message || 'Unable to load menu from Node.js API.');
      } finally {
        if (active) setLoading(false);
      }
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, search, sort, onCatalogLoaded]);

  const handleAddDirect = (juice) => {
    const variant = juice.category === 'bundles' ? 'Curated Pack' : '250ml';
    addToCart({
      key: `${juice.id}-${variant}`,
      id: juice.id,
      name: juice.name,
      variant,
      price: juice.price,
      image: juice.image,
      qty: 1
    });
    setRecentlyAddedId(juice.id);
    showToast(`Added ${juice.name} to your chilled bag`);
    setTimeout(() => setRecentlyAddedId((cur) => (cur === juice.id ? '' : cur)), 900);
  };

  const resetFilters = () => {
    setCategory('all');
    setSearch('');
    setSort('featured');
  };

  return (
    <section className="section-pad" id="menu">
      <div className="container">
        <div className="menu-header">
          <div>
            <span className="section-tag">Daily Cold-Pressed Menu</span>
            <h2 className="section-title">
              Pressed Fresh at Dawn.
              <br />
              Crafted for Every Ritual.
            </h2>
          </div>

          <div className="menu-controls">
            <div className="search-wrap">
              <Search size={16} />
              <input
                type="text"
                className="search-input"
                placeholder="Search ingredient or flavor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort juices"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="cal-asc">Calories: Lowest First</option>
            </select>
          </div>
        </div>

        <div className="filter-pills" role="tablist">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.key}
                type="button"
                className={`filter-pill ${category === cat.key ? 'active' : ''}`}
                onClick={() => setCategory(cat.key)}
              >
                {Icon && <Icon size={14} />}
                {cat.label}
              </button>
            );
          })}
        </div>

        {error && (
          <div
            style={{
              background: '#fff3f0',
              border: '1px solid #f4b8aa',
              padding: '1.25rem',
              borderRadius: '1rem',
              color: '#9b2c1a',
              marginBottom: '1.5rem'
            }}
          >
            {error} — Start the Node.js server (`npm run dev:server`) to load live menu items.
          </div>
        )}

        {loading && juices.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            Loading fresh orchard blends...
          </div>
        ) : juices.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'var(--bg-warm-sand)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--citrus-orange)',
                marginBottom: '0.85rem'
              }}
            >
              <CupSoda size={28} />
            </div>
            <h4 style={{ margin: '0 0 0.4rem' }}>No blends match that search</h4>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Try searching for &ldquo;ginger&rdquo;, &ldquo;kale&rdquo;, &ldquo;mango&rdquo;, or reset your filters.
            </p>
            <button type="button" className="btn-outline-pill" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="juice-grid">
            {juices.map((juice) => {
              const isAdded = recentlyAddedId === juice.id;
              return (
                <article key={juice.id} className="juice-card">
                  <div className="juice-img-wrap">
                    <img src={juice.image} alt={juice.name} loading="lazy" />
                    <span className="juice-tag-badge">{juice.tag}</span>
                    <span className="juice-cal-badge">{juice.calories} kcal</span>
                    <button
                      type="button"
                      className="quick-view-overlay"
                      onClick={() => setQuickViewJuice(juice)}
                      aria-label={`Quick view ${juice.name}`}
                      title="Quick view & nutrition"
                    >
                      <Eye size={17} />
                    </button>
                  </div>

                  <div className="juice-card-body">
                    <div className="juice-meta-row">
                      <span className="juice-cat-label">{juice.categoryLabel}</span>
                      <span className="juice-price">${juice.price.toFixed(2)}</span>
                    </div>
                    <h3 className="juice-name">{juice.name}</h3>
                    <p className="juice-desc">{juice.description}</p>
                    <div className="ingredient-list">
                      {juice.ingredients.slice(0, 3).map((ing) => (
                        <span key={ing} className="ingredient-chip">
                          {ing}
                        </span>
                      ))}
                    </div>

                    <div className="juice-card-actions">
                      <button
                        type="button"
                        className="btn-add-card"
                        onClick={() => handleAddDirect(juice)}
                      >
                        {isAdded ? <Check size={15} /> : <Plus size={15} />}
                        {isAdded ? 'Added!' : 'Add to Bag'}
                      </button>
                      <button
                        type="button"
                        className="btn-outline-pill"
                        onClick={() => setQuickViewJuice(juice)}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
