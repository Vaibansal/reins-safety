import { useApp } from '../context/AppContext.jsx';

export default function StatusBar({ inverted = false, variant = 'default' }) {
  const { activeShieldMode } = useApp();
  const protectedColor = activeShieldMode === 'storm' ? '#ef4444'
    : activeShieldMode === 'signal' ? '#f4a261'
    : '#22c55e';

  return (
    <div
      style={{ paddingTop: 14, paddingBottom: 14 }}
      className="flex items-center justify-between"
    >
      <div
        className={variant === 'anton' ? 'brand-logo-anton' : 'brand-logo'}
        style={{ color: inverted ? '#f4a261' : '#252938' }}
      >
        {variant === 'anton' ? 'REINS' : 'reins.'}
      </div>
      <div
        className="flex items-center"
        style={{
          gap: 8,
          background: inverted ? 'rgba(255,255,255,0.15)' : '#ffffff',
          padding: '6px 12px',
          borderRadius: 20,
          boxShadow: inverted ? 'none' : 'var(--card-shadow)',
        }}
      >
        <span
          style={{
            width: 8, height: 8, borderRadius: '50%',
            background: protectedColor,
            display: 'inline-block',
          }}
          className="pulse-dot-anim"
        />
        <span
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500,
            fontSize: 11,
            color: inverted ? '#ffffff' : '#252938',
            letterSpacing: 0.2,
          }}
        >
          {activeShieldMode === 'storm' ? 'Storm Active'
            : activeShieldMode === 'signal' ? 'Signal Live'
            : activeShieldMode === 'whisper' ? 'Whisper On'
            : 'Protected'}
        </span>
      </div>
    </div>
  );
}
