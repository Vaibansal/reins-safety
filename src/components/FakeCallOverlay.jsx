import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, PhoneOff } from 'lucide-react';

export default function FakeCallOverlay({ open, onClose, caller }) {
  const [connected, setConnected] = useState(false);
  const [callSec, setCallSec] = useState(0);

  useEffect(() => {
    if (!open) {
      setConnected(false);
      setCallSec(0);
    }
  }, [open]);

  useEffect(() => {
    if (!connected) return;
    const t = setInterval(() => setCallSec((s) => s + 1), 1000);
    const end = setTimeout(() => onClose?.(), 5000);
    return () => { clearInterval(t); clearTimeout(end); };
  }, [connected, onClose]);

  if (!open) return null;

  const fmt = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{    y: '100%' }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '60px 24px 48px',
      }}
    >
      <div style={{ width: '100%', textAlign: 'center' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: 16, color: '#ffffff' }}>
          {connected ? 'Connected' : 'Incoming Call'}
        </p>

        <div style={{ position: 'relative', width: 120, height: 120, margin: '32px auto 20px' }}>
          {!connected && [0, 0.6, 1.2].map((d, i) => (
            <span
              key={i}
              style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: '1.5px solid rgba(255,255,255,0.35)',
                animation: `ring-out 2.4s ${d}s linear infinite`,
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: '#252938',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 36, color: '#f4a261',
            }}
          >
            {caller?.initials || 'MK'}
          </div>
        </div>

        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 32, color: '#ffffff', marginBottom: 8 }}>
          {caller?.name || 'Meera K.'}
        </h2>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>
          {connected ? fmt(callSec) : `Mobile · ${caller?.phone || '+91 98765 43210'}`}
        </p>
      </div>

      <div className="flex items-center justify-center" style={{ gap: 80, marginTop: 24 }}>
        <button
          onClick={onClose}
          style={{
            width: 70, height: 70, borderRadius: '50%',
            background: '#ef4444',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(239,68,68,0.4)',
          }}
        >
          <PhoneOff size={26} color="#ffffff" />
        </button>
        {!connected && (
          <button
            onClick={() => setConnected(true)}
            style={{
              width: 70, height: 70, borderRadius: '50%',
              background: '#22c55e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(34,197,94,0.4)',
              animation: 'pulse-ring-green 1.6s ease-out infinite',
            }}
          >
            <Phone size={26} color="#ffffff" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
