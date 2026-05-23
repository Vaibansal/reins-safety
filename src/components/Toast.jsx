import { motion } from 'framer-motion';

const TONE_COLOR = {
  navy: '#081269',
  safe: '#22c55e',
  warn: '#f4a261',
  danger: '#ef4444',
};

export default function Toast({ message, tone = 'navy' }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0,  scale: 1 }}
      exit={{    opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        background: '#ffffff',
        borderRadius: 14,
        padding: '12px 16px',
        boxShadow: '0 12px 40px rgba(8,18,105,0.22)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        maxWidth: 360,
      }}
    >
      <span
        style={{
          width: 10, height: 10, borderRadius: '50%',
          background: TONE_COLOR[tone] || TONE_COLOR.navy,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 500,
          fontSize: 14,
          color: '#252938',
        }}
      >
        {message}
      </span>
    </motion.div>
  );
}
