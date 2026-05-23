import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';

function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

export default function RecordingIndicator() {
  const { recordingDuration, stopRecording } = useApp();
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      exit={{    y: -60, opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        background: '#ef4444',
        color: '#ffffff',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 70,
        boxShadow: '0 8px 24px rgba(239,68,68,0.35)',
      }}
    >
      <div className="flex items-center" style={{ gap: 10 }}>
        <span
          style={{
            width: 10, height: 10, borderRadius: '50%',
            background: '#ffffff',
            display: 'inline-block',
          }}
          className="recording-pulse"
        />
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 13, letterSpacing: 0.3 }}>
          Recording
        </span>
      </div>
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>
        {fmt(recordingDuration)}
      </span>
      <button
        onClick={stopRecording}
        style={{
          background: '#ffffff',
          color: '#ef4444',
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          padding: '6px 14px',
          borderRadius: 10,
        }}
      >
        Stop
      </button>
    </motion.div>
  );
}
