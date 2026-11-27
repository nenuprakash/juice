import { Droplets, Instagram, Youtube, Share2, MapPin, Clock, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#hero" className="brand-link" style={{ color: '#fff', marginBottom: '0.9rem' }}>
              <span className="brand-mark">
                <Droplets size={18} />
              </span>
              <span className="brand-text">SOLÉA</span>
            </a>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', maxWidth: 280 }}>
              Cold-pressed organic juicery crafting living botanical elixirs every morning in reusable glass.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <a href="#hero" className="social-pill" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#hero" className="social-pill" aria-label="Share"><Share2 size={16} /></a>
              <a href="#hero" className="social-pill" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
          </div>

          <div>
            <h5 style={{ margin: '0 0 0.85rem', fontSize: '0.98rem' }}>Shop</h5>
            <ul className="footer-links">
              <li><a href="#menu">All Juices</a></li>
              <li><a href="#build-box">Custom 6-Pack</a></li>
              <li><a href="#mood-finder">Mood Finder</a></li>
              <li><a href="#process">Our Process</a></li>
            </ul>
          </div>

          <div>
            <h5 style={{ margin: '0 0 0.85rem', fontSize: '0.98rem' }}>Juicery Bar</h5>
            <ul className="footer-links">
              <li><a href="#reviews">Customer Stories</a></li>
              <li><a href="#process">Bottle Returns</a></li>
              <li><a href="#process">Farm Partners</a></li>
            </ul>
          </div>

          <div>
            <h5 style={{ margin: '0 0 0.85rem', fontSize: '0.98rem' }}>Flagship Tasting Bar</h5>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.45rem' }}>
              <MapPin size={15} color="var(--lime-zest)" /> 418 Orchard Way, Suite 102
            </p>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.45rem' }}>
              <Clock size={15} color="var(--lime-zest)" /> Daily: 6:30 AM &ndash; 7:00 PM
            </p>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
              <Mail size={15} color="var(--lime-zest)" /> hello@soleajuicery.com
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingTop: '1.5rem'
          }}
        >
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
            &copy; 2026 SOLÉA Cold-Pressed Juicery. Crafted fresh daily.
          </p>
          <button
            type="button"
            className="btn-outline-pill"
            style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
            onClick={scrollToTop}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
