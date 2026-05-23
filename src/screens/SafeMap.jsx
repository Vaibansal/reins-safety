import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Check, X, AlertTriangle, ThumbsUp, Plus, Minus } from 'lucide-react';
import { useApp, MAP_PINS } from '../context/AppContext.jsx';
import StatusBar from '../components/StatusBar.jsx';

const enter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] },
};

const FILTERS = ['All', 'Safe Zones', 'Caution', 'Reported', 'Well-lit', 'CCTV'];

function pinColor(t) {
  return t === 'safe' ? '#22c55e' : t === 'caution' ? '#f97316' : '#ef4444';
}

function Pin({ pin, hovered, setHovered }) {
  const color = pinColor(pin.type);
  const isHover = hovered === pin.label;
  return (
    <div
      onMouseEnter={() => setHovered(pin.label)}
      onMouseLeave={() => setHovered(null)}
      onClick={() => setHovered(isHover ? null : pin.label)}
      style={{
        position: 'absolute',
        left: pin.x, top: pin.y,
        transform: `translate(-50%, -50%) scale(${isHover ? 1.3 : 1})`,
        transition: 'transform 0.2s ease',
        cursor: 'pointer',
        zIndex: isHover ? 20 : 10,
      }}
    >
      {pin.type === 'unsafe' && (
        <span
          className="pulse-ring-red"
          style={{
            position: 'absolute', inset: -3,
            borderRadius: '50%',
            background: 'transparent',
          }}
        />
      )}
      <div
        style={{
          width: 22, height: 22, borderRadius: '50%',
          background: color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#ffffff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.18), 0 0 0 2px #ffffff',
        }}
      >
        {pin.type === 'safe'   && <Check         size={12} strokeWidth={3} />}
        {pin.type === 'caution' && <AlertTriangle size={11} strokeWidth={2.5} />}
        {pin.type === 'unsafe'  && <X             size={12} strokeWidth={3} />}
      </div>
      <AnimatePresence>
        {isHover && (
          <motion.div
            initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
            style={{
              position: 'absolute',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#ffffff',
              borderRadius: 10,
              padding: '8px 12px',
              boxShadow: 'var(--card-shadow-hover)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 12, color: '#252938' }}>
              {pin.label}
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.6)', marginTop: 2 }}>
              {pin.note}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MapStreets() {
  return (
    <svg viewBox="0 0 360 280" width="100%" height="280" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, display: 'block' }}>
      <rect width="360" height="280" fill="#f0f4ff" />
      {/* side streets */}
      {[...Array(22)].map((_, i) => (
        <line key={`h${i}`} x1="0" x2="360" y1={i * 14} y2={i * 14 - 8} stroke="#dde3f4" strokeWidth="0.8" />
      ))}
      {[...Array(20)].map((_, i) => (
        <line key={`v${i}`} x1={i * 19} x2={i * 19 + 10} y1="0" y2="280" stroke="#dde3f4" strokeWidth="0.8" />
      ))}
      {/* main roads */}
      <line x1="0"   y1="150" x2="360" y2="120" stroke="#c8d0e8" strokeWidth="2" strokeLinecap="round" />
      <line x1="120" y1="0"   x2="160" y2="280" stroke="#c8d0e8" strokeWidth="2" strokeLinecap="round" />
      <line x1="0"   y1="60"  x2="360" y2="80"  stroke="#c8d0e8" strokeWidth="2" strokeLinecap="round" />
      <line x1="240" y1="0"   x2="270" y2="280" stroke="#c8d0e8" strokeWidth="2" strokeLinecap="round" />

      <text x="40"  y="146" fontSize="8" fill="#7a82a0" fontFamily="DM Sans" transform="rotate(-5 40 146)">MG Road</text>
      <text x="200" y="76"  fontSize="8" fill="#7a82a0" fontFamily="DM Sans" transform="rotate(3 200 76)">FC Road</text>
      <text x="146" y="200" fontSize="8" fill="#7a82a0" fontFamily="DM Sans" transform="rotate(86 146 200)">JM Road</text>
    </svg>
  );
}

function BottomSheet({ open, onClose, onSave }) {
  const [type, setType] = useState(null);
  const [note, setNote] = useState('');

  const opts = [
    { id: 'safe',    label: 'Safe',    color: '#22c55e', Icon: Check },
    { id: 'caution', label: 'Caution', color: '#f97316', Icon: AlertTriangle },
    { id: 'unsafe',  label: 'Unsafe',  color: '#ef4444', Icon: X },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(8,18,105,0.45)', zIndex: 90 }}
          />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ duration: 0.34, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              position: 'fixed',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              maxWidth: 480,
              background: '#ffffff',
              borderRadius: '24px 24px 0 0',
              padding: '20px 20px 32px',
              zIndex: 91,
            }}
          >
            <div style={{ width: 44, height: 5, borderRadius: 999, background: 'rgba(8,18,105,0.15)', margin: '0 auto 18px' }} />
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: '#252938', marginBottom: 14 }}>
              Mark this location
            </div>
            <div className="grid grid-cols-3" style={{ gap: 10 }}>
              {opts.map((o) => {
                const sel = type === o.id;
                const Icon = o.Icon;
                return (
                  <button
                    key={o.id}
                    onClick={() => setType(o.id)}
                    style={{
                      background: sel ? o.color : '#f8f8fc',
                      color: sel ? '#ffffff' : '#252938',
                      borderRadius: 16,
                      padding: '18px 8px',
                      transition: 'all 0.2s',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                    }}
                  >
                    <Icon size={22} color={sel ? '#ffffff' : o.color} />
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 13 }}>{o.label}</span>
                  </button>
                );
              })}
            </div>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note (optional)"
              style={{
                width: '100%',
                background: '#f8f8fc',
                marginTop: 14,
                padding: '14px 16px',
                borderRadius: 12,
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 14,
                color: '#081269',
              }}
            />
            <button
              onClick={() => { onSave(type); onClose(); setType(null); setNote(''); }}
              className="btn-primary"
              style={{ width: '100%', marginTop: 14, opacity: type ? 1 : 0.5 }}
              disabled={!type}
            >
              Submit Report
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function SafeMap() {
  const { pushToast } = useApp();
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState(null);
  const [sheet, setSheet] = useState(false);
  const [reports, setReports] = useState([
    { id: 1, type: 'safe',    label: 'FC Road',          note: 'Well lit, CCTV covered',       time: '2 hrs ago',  confirms: 22 },
    { id: 2, type: 'caution', label: 'Station Road',     note: 'Poorly lit after 9pm',         time: '45 min ago', confirms: 8 },
    { id: 3, type: 'unsafe',  label: 'Isolated parking', note: 'Multiple incidents reported',  time: '1 hr ago',   confirms: 19 },
  ]);

  const visiblePins = filter === 'All' ? MAP_PINS
    : filter === 'Safe Zones' ? MAP_PINS.filter((p) => p.type === 'safe')
    : filter === 'Caution'    ? MAP_PINS.filter((p) => p.type === 'caution')
    : filter === 'Reported'   ? MAP_PINS.filter((p) => p.type === 'unsafe')
    : MAP_PINS;

  const confirm = (id) => {
    setReports((r) => r.map((x) => x.id === id ? { ...x, confirms: x.confirms + 1, confirmed: true } : x));
    pushToast('Report confirmed — thank you', 'safe');
  };

  return (
    <motion.div {...enter} style={{ padding: '0 20px 24px' }}>
      <StatusBar />

      <h1 className="screen-title">Safe Map</h1>
      <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(37,41,56,0.55)', marginTop: 4, marginBottom: 14 }}>
        Community-powered. Updated live.
      </p>

      {/* MAP */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.06 }}
        style={{
          background: '#ffffff',
          borderRadius: 20,
          boxShadow: 'var(--card-shadow)',
          overflow: 'hidden',
          height: 280,
          position: 'relative',
        }}
      >
        <MapStreets />

        {visiblePins.map((p) => (
          <Pin key={p.label} pin={p} hovered={hovered} setHovered={setHovered} />
        ))}

        {/* User location */}
        <div style={{ position: 'absolute', left: '40%', top: '52%', transform: 'translate(-50%,-50%)' }}>
          <div
            className="pulse-ring-orange"
            style={{
              width: 16, height: 16, borderRadius: '50%',
              background: '#3b82f6',
              border: '2.5px solid #ffffff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          />
        </div>

        {/* Zoom controls */}
        <div style={{ position: 'absolute', right: 12, bottom: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button style={{ width: 32, height: 32, borderRadius: '50%', background: '#ffffff', boxShadow: 'var(--card-shadow)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Plus size={14} color="#252938" />
          </button>
          <button style={{ width: 32, height: 32, borderRadius: '50%', background: '#ffffff', boxShadow: 'var(--card-shadow)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Minus size={14} color="#252938" />
          </button>
        </div>
      </motion.div>

      {/* FILTERS */}
      <div
        className="no-scrollbar"
        style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                flexShrink: 0,
                background: active ? '#081269' : '#ffffff',
                color: active ? '#ffffff' : '#081269',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
                fontSize: 12,
                padding: '8px 14px',
                borderRadius: 999,
                boxShadow: active ? 'none' : 'var(--card-shadow)',
                transition: 'all 0.2s',
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* REPORTS */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}
        className="card"
        style={{ padding: 20, marginTop: 12 }}
      >
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 15, color: '#252938', marginBottom: 12 }}>
          Recent Reports
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {reports.map((r, i) => (
            <div
              key={r.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 0',
                borderTop: i === 0 ? 'none' : '1px solid rgba(8,18,105,0.06)',
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: pinColor(r.type), flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: '#252938' }}>
                  {r.label}
                </div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(8,18,105,0.6)', marginTop: 1 }}>
                  {r.note}
                </div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#e8884a', marginTop: 3, fontWeight: 500 }}>
                  {r.time} · {r.confirms} confirmed
                </div>
              </div>
              <button
                onClick={() => confirm(r.id)}
                style={{
                  flexShrink: 0,
                  background: r.confirmed ? '#22c55e' : '#f8f8fc',
                  color: r.confirmed ? '#ffffff' : '#081269',
                  borderRadius: 10,
                  padding: '8px 10px',
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11,
                  transition: 'all 0.2s',
                }}
              >
                {r.confirmed ? <Check size={12} /> : <ThumbsUp size={12} />}
                {r.confirmed ? 'Confirmed' : 'Confirm'}
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      <button
        onClick={() => setSheet(true)}
        className="btn-primary"
        style={{ width: '100%', marginTop: 12 }}
      >
        <MapPin size={16} /> Mark This Location
      </button>

      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        onSave={(type) => pushToast(`Marked as ${type}. Thank you.`, type === 'safe' ? 'safe' : type === 'caution' ? 'warn' : 'danger')}
      />
    </motion.div>
  );
}
