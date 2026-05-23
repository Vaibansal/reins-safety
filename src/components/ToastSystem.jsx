import { AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import Toast from './Toast.jsx';

export default function ToastSystem() {
  const { toasts } = useApp();
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 100,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        pointerEvents: 'none',
        width: 'max-content',
        maxWidth: '90%',
      }}
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} tone={t.tone} />
        ))}
      </AnimatePresence>
    </div>
  );
}
