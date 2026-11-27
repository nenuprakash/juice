import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastNotification() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <CheckCircle2 size={17} color="var(--lime-zest)" />
      <span>{toastMessage}</span>
    </div>
  );
}
