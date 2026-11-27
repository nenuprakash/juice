import { useState } from 'react';
import { juiceryApi } from '../api/juiceryApi';
import { useStore } from '../context/StoreContext';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await juiceryApi.subscribeNewsletter(trimmed);
      setEmail('');
      showToast(res.message || 'Welcome to SOLÉA! Use code FRESH15 for 15% off.');
    } catch (err) {
      setError(err.message || 'Subscription failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="newsletter-banner">
          <div>
            <span className="section-tag">Fresh Drops &amp; Seasonal Harvests</span>
            <h2 className="section-title">Join the Morning Pour Club</h2>
            <p style={{ color: 'var(--text-muted)', margin: '0.6rem 0 0' }}>
              Get early access to limited orchard harvests and an instant 15% welcome code.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="newsletter-input-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="btn-primary-citrus"
                style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem' }}
                disabled={loading}
              >
                {loading ? 'Joining...' : 'Get 15% Off'}
              </button>
            </div>
            {error && (
              <div style={{ color: '#c62828', fontSize: '0.84rem', marginTop: '0.5rem', paddingLeft: '1rem' }}>
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
