import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useApp } from './context/AppContext.jsx';

function SlideIllustration({ step }) {
  if (step === 0) {
    return (
      <svg viewBox="0 0 200 200" width="200" height="200" fill="none">
        <circle cx="100" cy="100" r="86" stroke="#f4a261" strokeWidth="1.5" opacity="0.35" />
        <circle cx="100" cy="100" r="60" stroke="#f4a261" strokeWidth="1.5" opacity="0.55" />
        <path d="M50 130 Q 100 60, 150 130" stroke="#f4a261" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="130" r="7" fill="#f4a261" />
        <circle cx="150" cy="130" r="7" fill="#f4a261" />
        <path d="M100 60 L100 100" stroke="#f4a261" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg viewBox="0 0 200 200" width="200" height="200" fill="none">
        <circle cx="100" cy="100" r="38" stroke="#f4a261" strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const cx = 100 + 76 * Math.cos(rad);
          const cy = 100 + 76 * Math.sin(rad);
          return (
            <g key={i}>
              <line x1="100" y1="100" x2={cx} y2={cy} stroke="#f4a261" strokeWidth="1" opacity="0.35" />
              <circle cx={cx} cy={cy} r="10" fill="#f4a261" opacity={i % 2 === 0 ? 1 : 0.5} />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="20" fill="#f4a261" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" width="200" height="200" fill="none">
      <rect x="40" y="60" width="120" height="80" rx="16" stroke="#f4a261" strokeWidth="2" />
      <line x1="60" y1="100" x2="140" y2="100" stroke="#f4a261" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <circle cx="100" cy="40" r="14" stroke="#f4a261" strokeWidth="2" />
      <path d="M80 60 Q 100 30, 120 60" stroke="#f4a261" strokeWidth="2" />
    </svg>
  );
}

export default function Onboarding({ onDone }) {
  const { setUserName } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');

  const slides = [
    { title: 'You hold the reins.',          sub: 'Safety with intent. Choices that are yours alone.' },
    { title: 'Your circle, always watching.',sub: 'A trusted few who move when you signal.' },
    { title: 'Set your name.',               sub: 'So your circle knows who needs them.' },
  ];

  const next = () => {
    if (step < 2) setStep(step + 1);
    else {
      if (name.trim()) setUserName(name.trim());
      localStorage.setItem('reins_onboarded', '1');
      onDone?.();
    }
  };

  const s = slides[step];

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: '#081269',
        display: 'flex', flexDirection: 'column',
        zIndex: 250,
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <div style={{ flex: 1, padding: '60px 28px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0,  opacity: 1 }}
              exit={{    x:-40, opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <SlideIllustration step={step} />
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${step}`}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{    y:-16, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p
              className="brand-logo"
              style={{ color: '#f4a261', fontSize: 22, marginBottom: 32 }}
            >
              reins.
            </p>
            <h1
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: 32,
                color: '#f4a261',
                lineHeight: 1.1,
                letterSpacing: -1,
                marginBottom: 12,
              }}
            >
              {s.title}
            </h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: 16, color: 'rgba(244,162,97,0.7)', lineHeight: 1.5 }}>
              {s.sub}
            </p>

            {step === 2 && (
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={{
                  marginTop: 24,
                  width: '100%',
                  background: '#ffffff',
                  color: '#252938',
                  borderRadius: 14,
                  padding: '16px 18px',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 15,
                  fontWeight: 500,
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ padding: '28px 28px 36px' }}>
        <div className="flex items-center justify-center" style={{ gap: 8, marginBottom: 24 }}>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{
                width: i === step ? 28 : 8,
                opacity: i === step ? 1 : 0.4,
              }}
              transition={{ duration: 0.25 }}
              style={{ height: 8, borderRadius: 999, background: '#f4a261' }}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={step === 2 && !name.trim()}
          className="btn-primary"
          style={{
            width: '100%',
            opacity: step === 2 && !name.trim() ? 0.5 : 1,
          }}
        >
          {step < 2 ? 'Continue' : 'Enter reins'}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
