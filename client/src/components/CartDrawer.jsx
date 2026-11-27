import { useState } from 'react';
import { X, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { juiceryApi } from '../api/juiceryApi';

const FREE_SHIPPING_THRESHOLD = 45.0;
const SHIPPING_FEE = 5.0;

export default function CartDrawer() {
  const {
    cart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    promoCode,
    setPromoCode,
    discountRate,
    setDiscountRate,
    setCompletedOrder,
    showToast
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isCartOpen) return null;

  const discountAmount = subtotal * discountRate;
  const afterDiscount = subtotal - discountAmount;
  const shipping = cart.length === 0 ? 0 : afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const progressPct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    try {
      const res = await juiceryApi.validatePromo(code);
      setPromoCode(res.code);
      setDiscountRate(res.discountRate);
      showToast(`Promo code ${res.code} applied (${res.discountRate * 100}% off)!`);
    } catch (err) {
      showToast(err.message || 'Invalid promo code. Try FRESH15.');
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    try {
      setSubmitting(true);
      const res = await juiceryApi.placeOrder({
        items: cart,
        promoCode,
        customer: {
          name: customerName,
          email: customerEmail,
          address: customerAddress
        }
      });

      clearCart();
      setPromoInput('');
      setCustomerName('');
      setCustomerEmail('');
      setCustomerAddress('');
      setIsCartOpen(false);
      setCompletedOrder(res.order);
    } catch (err) {
      showToast(err.message || 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsCartOpen(false);
      }}
    >
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <div className="cart-drawer-header">
          <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <ShoppingBag size={18} color="var(--citrus-orange)" /> Your Chilled Bag
          </h4>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer-body">
          <div
            style={{
              background: 'var(--bg-warm-sand)',
              padding: '0.85rem 1rem',
              borderRadius: '1rem',
              marginBottom: '1rem'
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.45rem' }}>
              {remainingForFreeShipping === 0 && cart.length > 0 ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#198754' }}>
                  <CheckCircle2 size={15} /> You unlocked FREE chilled delivery!
                </span>
              ) : (
                `Add $${remainingForFreeShipping.toFixed(2)} more for free chilled delivery`
              )}
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(19,37,27,0.1)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: '#198754',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
          </div>

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: 'var(--bg-warm-sand)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--citrus-orange)',
                  marginBottom: '0.8rem'
                }}
              >
                <ShoppingBag size={24} />
              </div>
              <h5 style={{ margin: '0 0 0.35rem' }}>Your chilled bag is empty</h5>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Pick a cold-pressed blend or build a custom 6-pack to get started.
              </p>
              <a
                href="#menu"
                className="btn-outline-pill"
                onClick={() => setIsCartOpen(false)}
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {cart.map((item) => (
                <div
                  key={item.key}
                  style={{
                    background: 'var(--bg-cream)',
                    border: '1px solid var(--border-soft)',
                    borderRadius: '1rem',
                    padding: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 58, height: 58, borderRadius: '0.75rem', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {item.variant} &middot; ${item.price.toFixed(2)}
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem' }}>
                      <button
                        type="button"
                        className="btn-outline-pill"
                        style={{ padding: '0.1rem 0.55rem', fontSize: '0.78rem' }}
                        onClick={() => updateCartQty(item.key, -1)}
                      >
                        -
                      </button>
                      <strong style={{ fontSize: '0.84rem' }}>{item.qty}</strong>
                      <button
                        type="button"
                        className="btn-outline-pill"
                        style={{ padding: '0.1rem 0.55rem', fontSize: '0.78rem' }}
                        onClick={() => updateCartQty(item.key, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#c62828',
                        fontSize: '0.74rem',
                        cursor: 'pointer',
                        padding: 0
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <form className="cart-drawer-footer" onSubmit={handleCheckout}>
            <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.85rem' }}>
              <input
                type="text"
                className="form-field"
                placeholder="Promo code (try FRESH15)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{ borderRadius: '999px' }}
              />
              <button type="button" className="btn-outline-pill" onClick={handleApplyPromo}>
                Apply
              </button>
            </div>

            <div style={{ display: 'grid', gap: '0.45rem', marginBottom: '0.85rem' }}>
              <input
                type="text"
                className="form-field"
                placeholder="Full name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
              <input
                type="email"
                className="form-field"
                placeholder="Email for morning receipt *"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
              />
              <input
                type="text"
                className="form-field"
                placeholder="Chilled delivery street address *"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                required
              />
            </div>

            <div style={{ fontSize: '0.86rem', display: 'grid', gap: '0.25rem', marginBottom: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#198754' }}>
                  <span>Promo ({promoCode})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Chilled Delivery</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  paddingTop: '0.45rem',
                  borderTop: '1px solid var(--border-soft)'
                }}
              >
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary-citrus"
              style={{ width: '100%' }}
              disabled={submitting}
            >
              {submitting ? 'Submitting to Press...' : 'Complete Morning Order'} <ArrowRight size={17} />
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
