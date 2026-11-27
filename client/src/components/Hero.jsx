import { ArrowRight, Grid, Leaf, Star } from 'lucide-react';

export default function Hero() {
  return (
    <header className="hero-section" id="hero">
      <div className="hero-ambient-blob blob-1" />
      <div className="hero-ambient-blob blob-2" />
      <div className="container hero-grid">
        <div>
          <div className="eyebrow-pill">
            <span className="pulse-dot" />
            <span>100% Organic &middot; Unpasteurized &middot; Zero Sugar Added</span>
          </div>
          <h1 className="hero-title">
            Pure Orchard Energy, <span className="text-gradient">Cold-Pressed</span> Daily.
          </h1>
          <p className="hero-subtitle">
            Small-batch botanical elixirs hydraulic-pressed at 4&deg;C to lock in living enzymes, bright citrus notes, and vibrant phytonutrients&mdash;bottled in reusable glass every dawn.
          </p>

          <div className="hero-cta-row">
            <a href="#menu" className="btn-primary-citrus">
              Explore the Menu <ArrowRight size={18} />
            </a>
            <a href="#build-box" className="btn-glass">
              <Grid size={17} /> Build Custom 6-Pack
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-val">1.8 kg</div>
              <div className="hero-stat-label">Produce per bottle</div>
            </div>
            <div>
              <div className="hero-stat-val">0 g</div>
              <div className="hero-stat-label">Added cane sugar</div>
            </div>
            <div>
              <div className="hero-stat-val">24 hrs</div>
              <div className="hero-stat-label">Harvest to doorstep</div>
            </div>
          </div>
        </div>

        <div className="hero-image-card">
          <img
            src="/images/hero-juice.jpg"
            alt="Assorted chilled glass bottles of cold-pressed organic juices with fresh fruit"
            className="hero-img"
          />
          <div className="floating-badge floating-top">
            <span className="badge-icon-leaf">
              <Leaf size={18} />
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>10-Ton Cold Press</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>5x living enzymes</div>
            </div>
          </div>

          <div className="floating-badge floating-bottom">
            <span className="rating-pill">
              <Star size={13} fill="#F4A922" color="#F4A922" /> 4.9
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>2,400+ Morning Rituals</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>Fresh batch ships at 6 AM</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
