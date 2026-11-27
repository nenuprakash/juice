import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Star, MessageSquarePlus } from 'lucide-react';
import { juiceryApi } from '../api/juiceryApi';
import { useStore } from '../context/StoreContext';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useStore();

  useEffect(() => {
    juiceryApi
      .getReviews()
      .then((data) => setReviews(data.reviews || []))
      .catch(() => {});
  }, []);

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(reviews.length / pageSize) - 1);
  const visibleReviews = reviews.slice(page * pageSize, page * pageSize + pageSize);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) {
      showToast('Please enter your name and review.');
      return;
    }
    try {
      setSubmitting(true);
      const data = await juiceryApi.submitReview({ name, role, rating, quote });
      setReviews(data.reviews || []);
      setPage(0);
      setName('');
      setRole('');
      setQuote('');
      setRating(5);
      setShowForm(false);
      showToast('Thank you! Your review is live.');
    } catch (err) {
      showToast(err.message || 'Could not submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-pad" id="reviews">
      <div className="container">
        <div className="reviews-header">
          <div>
            <span className="section-tag">Community Love</span>
            <h2 className="section-title">4.9/5 Across 2,400+ Reviews</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn-outline-pill"
              onClick={() => setShowForm((s) => !s)}
            >
              <MessageSquarePlus size={15} /> {showForm ? 'Close Form' : 'Write a Review'}
            </button>
            <button
              type="button"
              className="btn-outline-pill"
              style={{ padding: '0.55rem' }}
              onClick={() => setPage((p) => (p <= 0 ? maxPage : p - 1))}
              aria-label="Previous reviews"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              className="btn-outline-pill"
              style={{ padding: '0.55rem' }}
              onClick={() => setPage((p) => (p >= maxPage ? 0 : p + 1))}
              aria-label="Next reviews"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {showForm && (
          <form className="review-form-panel" onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <input
                type="text"
                className="form-field"
                placeholder="Your name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="text"
                className="form-field"
                placeholder="Role or ritual (e.g. Runner)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
              <select
                className="form-field"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                aria-label="Star rating"
              >
                <option value={5}>5 Stars — Loved it</option>
                <option value={4}>4 Stars — Great</option>
                <option value={3}>3 Stars — Good</option>
              </select>
            </div>
            <textarea
              className="form-field"
              rows={2}
              placeholder="Tell us your favorite cold-pressed blend..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              style={{ marginBottom: '0.85rem' }}
              required
            />
            <button type="submit" className="btn-primary-citrus" disabled={submitting} style={{ padding: '0.65rem 1.4rem' }}>
              {submitting ? 'Posting...' : 'Post Review'}
            </button>
          </form>
        )}

        <div className="reviews-grid">
          {visibleReviews.map((rev) => (
            <article key={rev.id} className="review-card">
              <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.85rem' }}>
                {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="#F4A922" color="#F4A922" />
                ))}
              </div>
              <p style={{ margin: '0 0 1.4rem', flex: 1 }}>&ldquo;{rev.quote}&rdquo;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className={`avatar-circle ${rev.tone || ''}`}>{rev.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{rev.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>{rev.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
