import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Shield, Circle, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import StatusBar from '../components/StatusBar.jsx';
import FakeCallOverlay from '../components/FakeCallOverlay.jsx';

const enter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] },
};

function Avatars({ contacts, size = 28, overlap = 8 }) {
  return (
    <div className="flex items-center">
      {contacts.slice(0, 3).map((c, i) => (
        <div
          key={c.id}
          style={{
            width: size, height: size, borderRadius: '50%',
            background: c.bgColor,
            color: '#ffffff',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 700,
            fontSize: size * 0.36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid #f4a261',
            marginLeft: i === 0 ? 0 : -overlap,
            position: 'relative',
            zIndex: 10 - i,
          }}
        >
          {c.initials}
        </div>
      ))}
    </div>
  );
}

function ActionCard({ children, delay = 0, onClick, style }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -2, boxShadow: 'var(--card-shadow-hover)' }}
      whileTap={{ scale: 0.97 }}
      style={{
        background: '#ffffff',
        borderRadius: 20,
        boxShadow: 'var(--card-shadow)',
        textAlign: 'left',
        ...style,
      }}
    >
      {children}
    </motion.button>
  );
}

function fmt(s) {
  return `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const { userName, contacts, isRecording, recordingDuration, startRecording, pushToast } = useApp();
  const [fakeCall, setFakeCall] = useState(false);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning,' : hour < 17 ? 'Good afternoon,' : 'Good evening,';

  const handleRecord = () => {
    if (isRecording) return;
    startRecording();
    pushToast('Recording started. Saved locally.', 'danger');
  };

  return (
    <motion.div {...enter} style={{ padding: '0 20px 24px' }}>
      <StatusBar variant="anton" />

      <div style={{ marginTop: 8 }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic', fontWeight: 300, fontSize: 15, color: '#252938', opacity: 0.7 }}>
          {greeting}
        </p>
        <h1
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 32,
            color: '#252938',
            letterSpacing: -1,
            lineHeight: 1.05,
            marginTop: 2,
          }}
        >
          {userName}
        </h1>

        <div className="flex items-center" style={{ gap: 10, marginTop: 12 }}>
          <Avatars contacts={contacts.filter((c) => c.active)} />
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(37,41,56,0.6)', letterSpacing: 0.3 }}>
            watching over you
          </span>
        </div>
      </div>

      <div style={{ height: 24 }} />

      {/* HERO ACTIONS */}
      <div className="grid grid-cols-2" style={{ gap: 10 }}>
        {/* JOURNEY GUARD */}
        <ActionCard
          delay={0.06}
          onClick={() => navigate('/journey')}
          style={{ height: 160, padding: 16, position: 'relative', overflow: 'hidden' }}
        >
          <div
            style={{
              display: 'inline-block',
              background: '#fef3e8',
              color: '#081269',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 600,
              fontSize: 9,
              letterSpacing: 1.2,
              padding: '4px 8px',
              borderRadius: 6,
            }}
          >
            GUARDIAN
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 60, marginTop: 4 }}>
            <svg width="44" height="34" viewBox="0 0 44 34" fill="none">
              <path
                d="M3 28 Q 14 6, 22 18 T 41 6"
                stroke="#081269"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="3"  cy="28" r="3.5" fill="#22c55e" />
              <circle cx="41" cy="6"  r="3.5" fill="#081269" />
            </svg>
          </div>

          <div>
            <div className="card-title">Journey Guard</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
              Set route & timer
            </div>
          </div>

          <div style={{ position: 'absolute', right: 14, bottom: 14, color: '#081269' }}>
            <ChevronRight size={18} />
          </div>
        </ActionCard>

        {/* I FEEL UNSAFE */}
        <ActionCard
          delay={0.12}
          onClick={() => navigate('/shield')}
          style={{
            height: 160,
            padding: 16,
            position: 'relative',
            background: '#081269',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at center, rgba(244,162,97,0.18) 0%, transparent 65%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 80, position: 'relative' }}>
            <div
              style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'rgba(244,162,97,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              className="pulse-ring-orange"
            >
              <Shield size={32} color="#f4a261" strokeWidth={2.2} />
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 16, color: '#f4a261' }}>
              I Feel Unsafe
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: 12, color: 'rgba(244,162,97,0.6)', marginTop: 2 }}>
              Get help now
            </div>
          </div>
        </ActionCard>
      </div>

      {/* QUICK ACTIONS 2x2 */}
      <div className="grid grid-cols-2" style={{ gap: 10, marginTop: 12 }}>
        {/* FAKE CALL */}
        <ActionCard
          delay={0.18}
          onClick={() => { setFakeCall(true); pushToast('Fake call incoming…', 'warn'); }}
          style={{ height: 100, padding: 16, position: 'relative', borderRadius: 16 }}
        >
          <div style={{ position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: '50%', background: '#f4a261' }} />
          <Phone size={22} color="#081269" strokeWidth={2.1} />
          <div style={{ marginTop: 10, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: '#252938' }}>
            Fake Call
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            Escape now
          </div>
        </ActionCard>

        {/* SAFE MAP */}
        <ActionCard
          delay={0.22}
          onClick={() => navigate('/map')}
          style={{ height: 100, padding: 16, borderRadius: 16 }}
        >
          <MapPin size={22} color="#081269" strokeWidth={2.1} />
          <div style={{ marginTop: 10, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: '#252938' }}>
            Safe Map
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            21 pins nearby
          </div>
        </ActionCard>

        {/* RECORD */}
        <ActionCard
          delay={0.26}
          onClick={handleRecord}
          style={{
            height: 100,
            padding: 16,
            borderRadius: 16,
            borderLeft: isRecording ? '3px solid #ef4444' : 'none',
          }}
        >
          {isRecording ? (
            <span
              className="recording-pulse"
              style={{ display: 'inline-block', width: 18, height: 18, borderRadius: '50%', background: '#ef4444' }}
            />
          ) : (
            <Circle size={22} color="#081269" strokeWidth={2.1} />
          )}
          <div style={{ marginTop: 10, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: isRecording ? '#ef4444' : '#252938' }}>
            {isRecording ? 'Recording' : 'Record'}
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            {isRecording ? fmt(recordingDuration) : 'Evidence vault'}
          </div>
        </ActionCard>

        {/* MY CIRCLE */}
        <ActionCard
          delay={0.30}
          onClick={() => navigate('/circle')}
          style={{ height: 100, padding: 16, borderRadius: 16 }}
        >
          <Avatars contacts={contacts} size={22} overlap={6} />
          <div style={{ marginTop: 10, fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: '#252938' }}>
            My Circle
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            {contacts.filter((c) => c.active).length} active
          </div>
        </ActionCard>
      </div>

      <p
        style={{
          textAlign: 'center',
          marginTop: 18,
          fontFamily: 'DM Sans, sans-serif',
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 11,
          color: 'rgba(37,41,56,0.45)',
          letterSpacing: 0.2,
        }}
      >
        Shake anywhere for instant SOS
      </p>

      <AnimatePresence>
        {fakeCall && (
          <FakeCallOverlay
            open={fakeCall}
            onClose={() => setFakeCall(false)}
            caller={{ name: 'Meera K.', initials: 'MK', phone: '+91 98765 43210' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
