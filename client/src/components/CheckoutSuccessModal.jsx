import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CheckoutSuccessModal() {
  const { completedOrder, setCompletedOrder } = useStore();

  if (!completedOrder) return null;

  return (
    <div
      className="overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCompletedOrder(null);
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '1.75rem',
          maxWidth: 460,
          width: '100%',
          padding: '2.5rem',
          textAlign: 'center',
          boxShadow: 'var(--shadow-lift)'
        }}
        role="dialog"
        aria-modal="true"
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'rgba(37, 165, 95, 0.14)',
            color: '#198754',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <CheckCircle2 size={34} />
        </div>
        <h3 style={{ fontSize: '1.65rem', marginBottom: '0.5rem' }}>
          Your Juices Are Queued for Dawn!
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: '0 0 1.2rem' }}>
          Order <strong>#{completedOrder.orderNumber}</strong> is confirmed for{' '}
          <strong>{completedOrder.customer?.name}</strong>. Total charged:{' '}
          <strong>${completedOrder.pricing?.total?.toFixed(2)}</strong>.
        </p>
        <div
          style={{
            background: 'var(--bg-warm-sand)',
            borderRadius: '1rem',
            padding: '0.85rem 1rem',
            fontSize: '0.86rem',
            marginBottom: '1.5rem'
          }}
        >
          Estimated Chilled Arrival: <strong>{completedOrder.estimatedArrival}</strong>
        </div>
        <button
          type="button"
          className="btn-primary-citrus"
          style={{ padding: '0.75rem 1.8rem' }}
          onClick={() => setCompletedOrder(null)}
        >
          Back to SOLÉA
        </button>
      </div>
    </div>
  );
}
