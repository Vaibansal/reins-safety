import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, Clock, Check } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import StatusBar from '../components/StatusBar.jsx';

const enter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] },
};

function fmtClock(s) {
  const m = Math.floor(s / 60);
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m.toString().padStart(2, '0')}:${sec}`;
}

function MapMock() {
  // generate a grid of streets
  return (
    <svg viewBox="0 0 360 200" width="100%" height="200" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width="360" height="200" fill="#f0f4ff" />
      {/* angled grid */}
      {[...Array(14)].map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 18} x2="360" y2={i * 18 - 12} stroke="#dde3f0" strokeWidth="1" />
      ))}
      {[...Array(16)].map((_, i) => (
        <line key={`v${i}`} x1={i * 26} y1="0" x2={i * 26 + 18} y2="200" stroke="#dde3f0" strokeWidth="1" />
      ))}
      {/* a couple thicker arterial roads */}
      <line x1="0" y1="120" x2="360" y2="92" stroke="#c8d0e8" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="80" y1="0" x2="120" y2="200" stroke="#c8d0e8" strokeWidth="2.2" strokeLinecap="round" />

      {/* safety zones */}
      <circle cx="80"  cy="160" r="40" fill="rgba(34,197,94,0.12)"  stroke="rgba(34,197,94,0.35)" strokeWidth="1" />
      <circle cx="280" cy="60"  r="36" fill="rgba(239,68,68,0.10)"  stroke="rgba(239,68,68,0.32)" strokeWidth="1" />

      {/* route — animated draw */}
      <path
        d="M40 170 Q 120 140, 160 120 T 260 80 T 330 40"
        stroke="#081269"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="draw-route-anim"
      />

      {/* start marker */}
      <circle cx="40" cy="170" r="8"  fill="#ffffff" stroke="#22c55e" strokeWidth="2.5" />
      <circle cx="40" cy="170" r="3"  fill="#22c55e" />

      {/* end pin: teardrop */}
      <g transform="translate(330 40)">
        <path
          d="M0 -16 C 9 -16, 14 -7, 14 -2 C 14 6, 6 12, 0 18 C -6 12, -14 6, -14 -2 C -14 -7, -9 -16, 0 -16 Z"
          fill="#081269"
        />
        <circle cx="0" cy="-4" r="4" fill="#ffffff" />
      </g>
    </svg>
  );
}

function InputRow({ dotColor, placeholder, value, onChange, isLast }) {
  return (
    <div className="flex items-center" style={{ gap: 14, position: 'relative' }}>
      <div style={{ width: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <span
          style={{
            width: 12, height: 12, borderRadius: '50%',
            background: dotColor,
            border: '2px solid #ffffff',
            boxShadow: '0 0 0 1.5px ' + dotColor,
          }}
        />
        {!isLast && (
          <div
            style={{
              position: 'absolute',
              top: 16, bottom: -24,
              borderLeft: '1.5px dashed rgba(8,18,105,0.25)',
            }}
          />
        )}
      </div>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          flex: 1,
          background: '#f8f8fc',
          borderRadius: 12,
          padding: '12px 14px',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 14,
          fontWeight: 400,
          color: '#081269',
        }}
      />
    </div>
  );
}

export default function JourneyGuard() {
  const {
    contacts, pushToast,
    journeyActive, journeyTimeRemaining,
    startJourney, stopJourney,
  } = useApp();
  const [from, setFrom] = useState('Office, Baner');
  const [to, setTo] = useState('Home, Viman Nagar');

  const warning = journeyActive && journeyTimeRemaining < 5 * 60;

  const handleStart = () => {
    startJourney(24);
    pushToast('Journey started. Circle is watching.', 'safe');
  };

  const handleCheckIn = () => {
    stopJourney();
    pushToast("You're safe. Circle notified.", 'safe');
  };

  return (
    <motion.div {...enter} style={{ padding: '0 20px 24px' }}>
      <StatusBar />

      <h1 className="screen-title" style={{ marginBottom: 16 }}>Journey Guard</h1>

      {/* MAP CARD */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.06 }}
        style={{
          background: '#ffffff',
          borderRadius: 20,
          boxShadow: 'var(--card-shadow)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <MapMock />
        <div
          className="pulse-soft-anim"
          style={{
            position: 'absolute',
            top: 12, right: 12,
            background: '#ef4444',
            color: '#ffffff',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: 0.6,
            padding: '3px 8px',
            borderRadius: 6,
          }}
        >
          LIVE
        </div>
      </motion.div>

      {/* JOURNEY SETUP */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12 }}
        className="card"
        style={{ padding: 20, marginTop: 12 }}
      >
        <div className="label-caps" style={{ marginBottom: 12 }}>Route</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <InputRow dotColor="#22c55e" placeholder="From"  value={from} onChange={(e) => setFrom(e.target.value)} />
          <InputRow dotColor="#081269" placeholder="To"    value={to}   onChange={(e) => setTo(e.target.value)}   isLast />
        </div>
      </motion.div>

      {/* ETA TIMER */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.18 }}
        className="card"
        style={{
          padding: 24,
          marginTop: 12,
          textAlign: 'center',
          borderLeft: warning ? '4px solid #ef4444' : 'none',
        }}
      >
        <div className="label-caps">Auto-alert in</div>
        <div
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 52,
            color: warning ? '#ef4444' : '#252938',
            letterSpacing: -1.5,
            lineHeight: 1.05,
            marginTop: 4,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {fmtClock(journeyTimeRemaining)}
        </div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic', fontWeight: 300, fontSize: 12, color: 'rgba(8,18,105,0.6)', marginTop: 6 }}>
          If you don't check in, your circle is alerted
        </p>
      </motion.div>

      {/* BUTTONS */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24 }}
        className="flex"
        style={{ gap: 10, marginTop: 12 }}
      >
        {!journeyActive ? (
          <button onClick={handleStart} className="btn-primary" style={{ flex: 1 }}>
            <Navigation size={16} /> Start Journey
          </button>
        ) : (
          <>
            <button onClick={stopJourney} className="btn-secondary" style={{ flex: 1 }}>
              <Clock size={16} /> Cancel
            </button>
            <button onClick={handleCheckIn} className="btn-primary" style={{ flex: 1 }}>
              <Check size={16} /> I'm Safe
            </button>
          </>
        )}
      </motion.div>

      {/* WATCHING YOU */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.30 }}
        className="card"
        style={{ padding: 20, marginTop: 12 }}
      >
        <div className="label-caps" style={{ marginBottom: 14 }}>Your circle is watching</div>
        <div className="flex" style={{ gap: 18, justifyContent: 'space-around' }}>
          {contacts.slice(0, 3).map((c) => (
            <div key={c.id} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: c.bgColor,
                  color: '#ffffff',
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 700,
                  fontSize: 16,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto',
                  border: '2px solid #ffffff',
                }}
                className={journeyActive ? 'pulse-ring-green' : ''}
              >
                {c.initials}
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: 11, color: '#252938', marginTop: 8 }}>
                {c.name.split(' ')[0]}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
