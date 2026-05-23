import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Plus, Phone, Mic, Trash2, Share2, ChevronDown, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import StatusBar from '../components/StatusBar.jsx';

const enter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] },
};

const LEVELS = [
  { id: 'whisper', label: 'Whisper', color: '#f4a261' },
  { id: 'signal',  label: 'Signal',  color: '#081269' },
  { id: 'storm',   label: 'Storm',   color: '#ef4444' },
];

function Avatar({ contact, size = 48 }) {
  return (
    <div
      style={{
        width: size, height: size, borderRadius: '50%',
        background: contact.bgColor,
        color: '#ffffff',
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: 700,
        fontSize: size * 0.38,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {contact.initials}
    </div>
  );
}

function ContactCard({ contact, onUpdate, onTest, onCall }) {
  const toggleLevel = (lvl) => {
    const has = contact.alertLevels.includes(lvl);
    const next = has ? contact.alertLevels.filter((x) => x !== lvl) : [...contact.alertLevels, lvl];
    onUpdate(contact.id, { alertLevels: next });
  };

  return (
    <div className="card" style={{ padding: 18 }}>
      <div className="flex" style={{ gap: 14, alignItems: 'center' }}>
        <Avatar contact={contact} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 16, color: '#252938' }}>
            {contact.name}
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
            {contact.relation} · {contact.phone}
          </div>
        </div>
        <div className="flex items-center" style={{ gap: 6, flexShrink: 0 }}>
          <span className="pulse-dot-anim" style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: 11, color: '#22c55e' }}>Active</span>
        </div>
      </div>

      <div className="flex" style={{ gap: 6, marginTop: 14 }}>
        {LEVELS.map((l) => {
          const on = contact.alertLevels.includes(l.id);
          return (
            <button
              key={l.id}
              onClick={() => toggleLevel(l.id)}
              style={{
                flex: 1,
                background: on ? l.color : 'transparent',
                color: on ? '#ffffff' : l.color,
                border: `1.5px solid ${l.color}`,
                borderRadius: 999,
                padding: '6px 0',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 600,
                fontSize: 11,
                letterSpacing: 0.4,
                transition: 'all 0.2s',
              }}
            >
              {l.label}
            </button>
          );
        })}
      </div>

      <div style={{ height: 1, background: 'rgba(8,18,105,0.06)', margin: '14px -18px 0' }} />

      <div className="flex" style={{ gap: 10, marginTop: 14 }}>
        <button
          onClick={() => onTest(contact)}
          style={{
            flex: 1,
            background: '#ffffff',
            color: '#081269',
            border: '1.5px solid rgba(8,18,105,0.15)',
            borderRadius: 10,
            padding: '8px 12px',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 600,
            fontSize: 12,
          }}
        >
          Test Alert
        </button>
        <button
          onClick={() => onCall(contact)}
          className="btn-primary"
          style={{ flex: 1, padding: '8px 12px', fontSize: 12, borderRadius: 10 }}
        >
          <Phone size={13} /> Call Now
        </button>
      </div>
    </div>
  );
}

function AddSheet({ open, onClose, onSave }) {
  const [form, setForm] = useState({ name: '', relation: 'Friend', phone: '', alertLevels: ['whisper', 'signal', 'storm'] });
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    if (open) setForm({ name: '', relation: 'Friend', phone: '', alertLevels: ['whisper', 'signal', 'storm'] });
  }, [open]);

  const toggleLvl = (l) => setForm((f) => ({
    ...f,
    alertLevels: f.alertLevels.includes(l) ? f.alertLevels.filter((x) => x !== l) : [...f.alertLevels, l],
  }));

  const valid = form.name.trim() && form.phone.trim();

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
              bottom: 0, left: '50%', transform: 'translateX(-50%)',
              width: '100%', maxWidth: 480,
              background: '#ffffff',
              borderRadius: '24px 24px 0 0',
              padding: '20px 20px 32px',
              zIndex: 91,
              maxHeight: '85vh',
              overflowY: 'auto',
            }}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: '#252938' }}>
                Add to your circle
              </div>
              <button onClick={onClose}><X size={20} color="#252938" /></button>
            </div>

            <div className="label-caps" style={{ marginBottom: 6 }}>Name</div>
            <input
              autoFocus
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              style={{
                width: '100%', background: '#f8f8fc', borderRadius: 12,
                padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 500,
                color: '#081269', marginBottom: 14,
              }}
            />

            <div className="label-caps" style={{ marginBottom: 6 }}>Relationship</div>
            <div style={{ position: 'relative', marginBottom: 14 }}>
              <button
                onClick={() => setDropdown(!dropdown)}
                style={{
                  width: '100%', background: '#f8f8fc', borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#081269',
                }}
              >
                {form.relation}
                <ChevronDown size={16} />
              </button>
              {dropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0, right: 0,
                    background: '#ffffff',
                    borderRadius: 12,
                    boxShadow: 'var(--card-shadow-hover)',
                    overflow: 'hidden',
                    zIndex: 5,
                  }}
                >
                  {['Sister', 'Mother', 'Friend', 'Best friend', 'Partner', 'Colleague', 'Other'].map((r) => (
                    <button
                      key={r}
                      onClick={() => { setForm({ ...form, relation: r }); setDropdown(false); }}
                      style={{
                        width: '100%', padding: '12px 16px',
                        textAlign: 'left',
                        fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#252938',
                        background: form.relation === r ? '#fef3e8' : '#ffffff',
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="label-caps" style={{ marginBottom: 6 }}>Phone</div>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 9XXXX XXXXX"
              style={{
                width: '100%', background: '#f8f8fc', borderRadius: 12,
                padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 500,
                color: '#081269', marginBottom: 14,
              }}
            />

            <div className="label-caps" style={{ marginBottom: 8 }}>Alert levels they receive</div>
            <div className="flex" style={{ gap: 8, marginBottom: 20 }}>
              {LEVELS.map((l) => {
                const on = form.alertLevels.includes(l.id);
                return (
                  <button
                    key={l.id}
                    onClick={() => toggleLvl(l.id)}
                    style={{
                      flex: 1,
                      background: on ? l.color : '#f8f8fc',
                      color: on ? '#ffffff' : l.color,
                      border: `1.5px solid ${on ? l.color : 'rgba(8,18,105,0.10)'}`,
                      borderRadius: 12,
                      padding: '12px 0',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 600,
                      fontSize: 12,
                      transition: 'all 0.2s',
                    }}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => { if (valid) { onSave(form); onClose(); } }}
              disabled={!valid}
              className="btn-primary"
              style={{ width: '100%', opacity: valid ? 1 : 0.5 }}
            >
              Save to Circle
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Waveform({ active = false }) {
  // 40 bars
  const bars = useRef(Array.from({ length: 40 }, () => 30 + Math.random() * 70)).current;
  return (
    <div className="flex items-end" style={{ gap: 2, height: 24 }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 2,
            height: `${h}%`,
            background: active ? '#081269' : '#e2e8f0',
            borderRadius: 1,
            transition: 'background 0.2s',
          }}
        />
      ))}
    </div>
  );
}

export default function MyCircle() {
  const {
    contacts, addContact, updateContact, pushToast,
    setDisguiseMode,
    recordings, setRecordings,
    isRecording, startRecording,
  } = useApp();
  const [sheet, setSheet] = useState(false);
  const [hoveredRec, setHoveredRec] = useState(null);
  const [disguiseToggle, setDisguiseToggle] = useState(false);

  const onTest = (c) => pushToast(`Test alert sent to ${c.name.split(' ')[0]}`, 'warn');
  const onCall = (c) => pushToast(`Calling ${c.name.split(' ')[0]}…`, 'navy');
  const onDelete = (id) => {
    setRecordings((rs) => rs.filter((r) => r.id !== id));
    pushToast('Recording removed from vault');
  };
  const onShare = (r) => pushToast(`Sharing ${r.name}…`, 'safe');

  const onSave = (form) => {
    addContact(form);
    pushToast(`${form.name} added to your circle`, 'safe');
  };

  return (
    <motion.div {...enter} style={{ padding: '0 20px 24px' }}>
      <StatusBar />

      <h1 className="screen-title" style={{ marginBottom: 14 }}>My Circle</h1>

      {/* DISGUISE BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="card"
        style={{
          padding: 16,
          marginBottom: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          borderLeft: '4px solid #081269',
        }}
      >
        <div
          style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(8,18,105,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Lock size={18} color="#081269" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14, color: '#252938' }}>
            Disguise Mode
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 1 }}>
            Tap "=" 5× in calculator to return
          </div>
        </div>
        <button
          onClick={() => {
            const nv = !disguiseToggle;
            setDisguiseToggle(nv);
            if (nv) {
              setTimeout(() => {
                setDisguiseMode(true);
                setDisguiseToggle(false);
              }, 250);
            }
          }}
          aria-label="Toggle disguise"
          style={{
            width: 46, height: 28, borderRadius: 999,
            background: disguiseToggle ? '#081269' : '#dde3f0',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <motion.span
            animate={{ x: disguiseToggle ? 20 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{
              position: 'absolute', top: 2,
              width: 24, height: 24, borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
            }}
          />
        </button>
      </motion.div>

      {/* CONTACTS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {contacts.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 + i * 0.06 }}
          >
            <ContactCard contact={c} onUpdate={updateContact} onTest={onTest} onCall={onCall} />
          </motion.div>
        ))}

        {/* ADD CONTACT */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 + contacts.length * 0.06 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setSheet(true)}
          style={{
            background: 'rgba(255,255,255,0.5)',
            border: '2px dashed rgba(8,18,105,0.25)',
            borderRadius: 20,
            padding: 22,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: '#ffffff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <Plus size={18} color="#081269" />
          </div>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: 14, color: 'rgba(8,18,105,0.7)' }}>
            Add to your circle
          </span>
        </motion.button>
      </div>

      {/* EVIDENCE VAULT */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}
        className="card"
        style={{ padding: 20, marginTop: 14 }}
      >
        <div className="flex items-center justify-between" style={{ marginBottom: 2 }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 15, color: '#252938' }}>
            Evidence Vault
          </div>
          <Lock size={14} color="rgba(8,18,105,0.45)" />
        </div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.5)', marginTop: 2, marginBottom: 14 }}>
          Encrypted locally. Share only when you choose.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {recordings.map((r, i) => (
            <div
              key={r.id}
              onMouseEnter={() => setHoveredRec(r.id)}
              onMouseLeave={() => setHoveredRec(null)}
              style={{
                padding: '12px 0',
                borderTop: i === 0 ? 'none' : '1px solid rgba(8,18,105,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div style={{ width: 64, flexShrink: 0 }}>
                <Waveform active={hoveredRec === r.id} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#081269', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {r.name}
                </div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(8,18,105,0.55)', marginTop: 2 }}>
                  {r.duration}
                </div>
              </div>
              <button onClick={() => onShare(r)} style={{ padding: 6 }}>
                <Share2 size={16} color="#081269" />
              </button>
              <button onClick={() => onDelete(r.id)} style={{ padding: 6 }}>
                <Trash2 size={16} color="#ef4444" />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            if (isRecording) {
              pushToast('Already recording', 'warn');
              return;
            }
            startRecording();
            pushToast('Recording started', 'danger');
          }}
          className="btn-danger"
          style={{ width: '100%', marginTop: 14 }}
        >
          <Mic size={16} /> Start New Recording
        </button>
      </motion.div>

      <AddSheet open={sheet} onClose={() => setSheet(false)} onSave={onSave} />
    </motion.div>
  );
}
