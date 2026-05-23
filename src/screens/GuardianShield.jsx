import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellOff, Radio, AlertTriangle, ChevronRight, Check, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import StatusBar from '../components/StatusBar.jsx';
import FakeCallOverlay from '../components/FakeCallOverlay.jsx';

const enter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] },
};

const SITUATIONS = [
  { id: 'followed',   label: 'Being followed',           dot: '#ef4444' },
  { id: 'threat',     label: 'Threatening person nearby',dot: '#ef4444' },
  { id: 'lost',       label: "I'm lost or stranded",     dot: '#f4a261' },
  { id: 'watched',    label: 'I feel watched',           dot: '#f4a261' },
];

function ShieldModeCard({ mode, active, onClick, icon: Icon }) {
  const isWhisper = mode === 'whisper';
  const isSignal  = mode === 'signal';
  const isStorm   = mode === 'storm';

  let bg = '#ffffff';
  let borderL = '4px solid rgba(244,162,97,0.3)';
  let titleColor = '#252938';
  let subColor = 'rgba(8,18,105,0.55)';
  let iconColor = '#f4a261';

  if (isWhisper) {
    if (active) { bg = '#fef9f4'; borderL = '4px solid #f4a261'; }
  }
  if (isSignal) {
    if (!active) { bg = '#f6f7fb'; borderL = '4px solid rgba(8,18,105,0.15)'; iconColor = '#081269'; }
    else         { bg = '#f4a261'; borderL = '4px solid #e8884a'; titleColor = '#252938'; subColor = 'rgba(37,41,56,0.7)'; iconColor = '#252938'; }
  }
  if (isStorm) {
    borderL = '4px solid #ef4444';
    if (active) { bg = '#ef4444'; titleColor = '#ffffff'; subColor = 'rgba(255,255,255,0.85)'; iconColor = '#ffffff'; }
    else        { iconColor = '#ef4444'; titleColor = '#252938'; }
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      animate={isStorm && active ? { boxShadow: ['0 0 0 0 rgba(239,68,68,0.55)', '0 0 0 14px rgba(239,68,68,0)', '0 0 0 0 rgba(239,68,68,0)'] } : {}}
      transition={isStorm && active ? { duration: 1.6, repeat: Infinity } : {}}
      style={{
        background: bg,
        borderRadius: 20,
        borderLeft: borderL,
        boxShadow: 'var(--card-shadow)',
        padding: '18px 18px 18px 20px',
        textAlign: 'left',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <div
        style={{
          width: 44, height: 44, borderRadius: 12,
          background: isStorm && active ? 'rgba(255,255,255,0.18)'
            : isSignal && active ? 'rgba(37,41,56,0.10)'
            : 'rgba(244,162,97,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon size={22} color={iconColor} strokeWidth={2.2} />
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 15,
            color: isStorm ? (active ? '#ffffff' : '#ef4444') : titleColor,
            letterSpacing: 0.5,
          }}
        >
          {mode.toUpperCase()}
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400, fontSize: 12, color: subColor, marginTop: 3, lineHeight: 1.4 }}>
          {mode === 'whisper' && 'Silent location ping to your circle. They know, you stay calm.'}
          {mode === 'signal'  && "Sends 'Heading home' with live location to your circle."}
          {mode === 'storm'   && 'Full SOS. 112 dialed. Audio recording. Circle alerted.'}
        </div>
      </div>
      <div style={{ color: iconColor, flexShrink: 0 }}>
        {active ? <Check size={18} /> : <ChevronRight size={18} />}
      </div>
    </motion.button>
  );
}

export default function GuardianShield() {
  const {
    activeShieldMode, setActiveShieldMode,
    startRecording, isRecording,
    pushToast,
  } = useApp();
  const [situation, setSituation] = useState(null);
  const [fakeOn, setFakeOn] = useState(false);
  const [fakeCountdown, setFakeCountdown] = useState(0);
  const [showCall, setShowCall] = useState(false);

  // make whole page navy
  useEffect(() => {
    document.body.style.background = '#081269';
    return () => { document.body.style.background = '#f4a261'; };
  }, []);

  // fake call countdown
  useEffect(() => {
    if (!fakeOn) return;
    setFakeCountdown(30);
    const t = setInterval(() => {
      setFakeCountdown((c) => {
        if (c <= 1) {
          clearInterval(t);
          setShowCall(true);
          setFakeOn(false);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [fakeOn]);

  const pickMode = (m) => {
    if (activeShieldMode === m) {
      setActiveShieldMode(null);
      pushToast(`${m.toUpperCase()} deactivated`);
      return;
    }
    setActiveShieldMode(m);
    if (m === 'whisper') pushToast('Whisper sent. Your circle sees you.',           'warn');
    if (m === 'signal')  pushToast('Signal live. Circle has your location.',       'warn');
    if (m === 'storm')   {
      pushToast('STORM active. Emergency contacts notified.', 'danger');
      if (!isRecording) startRecording();
    }
  };

  const pickSituation = (s) => {
    setSituation(s.id);
    pushToast(`Situation logged — guidance below`, 'navy');
  };

  return (
    <motion.div {...enter} style={{ padding: '0 20px 24px', minHeight: '100vh' }}>
      <StatusBar inverted />

      <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 22, color: '#f4a261', letterSpacing: -0.5 }}>
        Guardian Shield
      </h1>
      <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: 14, color: 'rgba(244,162,97,0.7)', marginTop: 4, marginBottom: 18 }}>
        You're in control. Choose your level.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4, delay:0.06 }}>
          <ShieldModeCard mode="whisper" active={activeShieldMode==='whisper'} onClick={()=>pickMode('whisper')} icon={BellOff} />
        </motion.div>
        <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4, delay:0.12 }}>
          <ShieldModeCard mode="signal"  active={activeShieldMode==='signal'}  onClick={()=>pickMode('signal')}  icon={Radio} />
        </motion.div>
        <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4, delay:0.18 }}>
          <ShieldModeCard mode="storm"   active={activeShieldMode==='storm'}   onClick={()=>pickMode('storm')}   icon={AlertTriangle} />
        </motion.div>
      </div>

      {/* SITUATION ENGINE */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.24 }}
        className="card"
        style={{ padding: 20, marginTop: 16 }}
      >
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 15, color: '#252938', marginBottom: 12 }}>
          What's happening?
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SITUATIONS.map((s) => {
            const sel = situation === s.id;
            return (
              <motion.button
                key={s.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => pickSituation(s)}
                style={{
                  background: sel ? '#fef9f4' : '#f8f8f8',
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  borderLeft: sel ? '3px solid #f4a261' : '3px solid transparent',
                  transition: 'all 0.2s ease',
                  textAlign: 'left',
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
                <span style={{ flex: 1, fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#252938' }}>{s.label}</span>
                <ChevronRight size={16} color="rgba(8,18,105,0.4)" />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* FAKE CALL CARD */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.30 }}
        className="card"
        style={{ padding: 20, marginTop: 12, display: 'flex', alignItems: 'center', gap: 14 }}
      >
        <div
          style={{
            width: 44, height: 44, borderRadius: 12,
            background: '#fef3e8',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Phone size={20} color="#081269" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 15, color: '#252938' }}>
            Fake Incoming Call
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: fakeOn ? '#f4a261' : 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            {fakeOn ? `Ringing in ${fakeCountdown}s…` : 'Rings in 30 seconds. Looks completely real.'}
          </div>
        </div>
        <button
          onClick={() => fakeOn ? setFakeOn(false) : setShowCall(true)}
          aria-label="Toggle fake call"
          style={{
            width: 46, height: 28, borderRadius: 999,
            background: fakeOn ? '#f4a261' : '#dde3f0',
            position: 'relative',
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
        >
          <motion.span
            animate={{ x: fakeOn ? 20 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{
              position: 'absolute',
              top: 2,
              width: 24, height: 24, borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
            }}
          />
        </button>
      </motion.div>

      <AnimatePresence>
        {showCall && (
          <FakeCallOverlay
            open={showCall}
            onClose={() => setShowCall(false)}
            caller={{ name: 'Meera K.', initials: 'MK', phone: '+91 98765 43210' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
