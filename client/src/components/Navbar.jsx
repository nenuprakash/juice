import { useEffect, useState } from 'react';
import { Droplets, ShoppingBag, PackageCheck, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className={`modern-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-shell">
          <a href="#hero" className="brand-link">
            <span className="brand-mark">
              <Droplets size={18} />
            </span>
            <span className="brand-text">SOLÉA</span>
          </a>

          <ul className="nav-links">
            <li><a href="#menu">Juices</a></li>
            <li><a href="#build-box">Box Builder</a></li>
            <li><a href="#process">Cold-Press</a></li>
            <li><a href="#mood-finder">Mood Finder</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>

          <div className="nav-actions">
            <a href="#build-box" className="btn-outline-pill hide-mobile">
              <PackageCheck size={15} /> Build 6-Pack
            </a>
            <button type="button" className="btn-cart" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={16} />
              <span className="hide-mobile">Bag</span>
              <span className="cart-badge">{cartCount}</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer-nav ${mobileOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#menu" onClick={closeMobile}>Juices</a></li>
            <li><a href="#build-box" onClick={closeMobile}>Box Builder</a></li>
            <li><a href="#process" onClick={closeMobile}>Cold-Press</a></li>
            <li><a href="#mood-finder" onClick={closeMobile}>Mood Finder</a></li>
            <li><a href="#reviews" onClick={closeMobile}>Reviews</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
