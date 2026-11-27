import { useEffect, useRef, useState } from 'react';
import { Droplets, Truck, Recycle, ShieldCheck } from 'lucide-react';

export default function ProcessBento() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState({ enzymes: 0, hours: 0, organic: 0 });
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setCounts({ enzymes: 5, hours: 72, organic: 100 });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 900;

          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            setCounts({
              enzymes: Math.round(5 * p),
              hours: Math.round(72 * p),
              organic: Math.round(100 * p)
            });
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-pad" id="process" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 640, marginInline: 'auto' }}>
          <span className="section-tag">Why Cold-Pressed Matters</span>
          <h2 className="section-title">
            Zero Heat. Zero Shortcuts.
            <br />
            Maximum Living Nutrition.
          </h2>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-dark">
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(200, 230, 76, 0.16)',
                  color: 'var(--lime-zest)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  padding: '0.32rem 0.85rem',
                  borderRadius: '999px',
                  marginBottom: '1rem'
                }}
              >
                <Droplets size={14} /> Hydraulic Extraction
              </span>
              <h3 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', marginBottom: '0.9rem' }}>
                10 Tons of Gentle Pressure at 4&deg;C
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.68)', marginBottom: '2rem' }}>
                Unlike centrifugal juicers whose spinning blades generate heat and oxidize delicate vitamins, our hydraulic press gently squeezes every drop from organic leaves, roots, and citrus without introducing oxygen.
              </p>
            </div>

            <div className="bento-stats-row">
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--lime-zest)' }}>
                  {counts.enzymes}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>x more enzymes</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--lime-zest)' }}>
                  {counts.hours}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>hrs peak vitality</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--lime-zest)' }}>
                  {counts.organic}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>% organic harvest</div>
              </div>
            </div>
          </div>

          <div className="bento-right-stack">
            <div className="bento-card bento-citrus">
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    background: 'rgba(19, 37, 27, 0.1)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.75rem',
                    borderRadius: '999px',
                    marginBottom: '0.6rem'
                  }}
                >
                  Dawn Harvest
                </span>
                <h4 style={{ margin: '0 0 0.45rem', fontSize: '1.25rem', fontWeight: 700 }}>
                  Farm-to-Bottle in Under 24 Hours
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', opacity: 0.85 }}>
                  We partner directly with regenerative orchards within 120 miles so your greens are crisp, never warehouse-stored.
                </p>
              </div>
              <div className="bento-icon-circle">
                <Truck size={26} />
              </div>
            </div>

            <div className="bento-card bento-sage">
              <div className="bento-icon-sm">
                <Recycle size={20} />
              </div>
              <h4 style={{ margin: '0 0 0.45rem', fontSize: '1.15rem', fontWeight: 700 }}>
                Closed-Loop Glass
              </h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Return 6 rinsed glass bottles on your next delivery and get $6 credit automatically.
              </p>
            </div>

            <div className="bento-card bento-cream">
              <div className="bento-icon-sm">
                <ShieldCheck size={20} />
              </div>
              <h4 style={{ margin: '0 0 0.45rem', fontSize: '1.15rem', fontWeight: 700 }}>
                Never HPP Treated
              </h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                No high-pressure heat or pasteurization&mdash;just pure raw flavor delivered chilled.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
