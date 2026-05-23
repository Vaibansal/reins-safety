import { createContext, useContext, useEffect, useRef, useState } from 'react';

const AppContext = createContext(null);

const DEFAULT_CONTACTS = [
  { id: 1, name: 'Priya Singh',   initials: 'PS', relation: 'Sister',      phone: '+91 98765 43210', bgColor: '#081269', alertLevels: ['whisper', 'signal', 'storm'], active: true },
  { id: 2, name: 'Meera K.',      initials: 'MK', relation: 'Best friend', phone: '+91 87654 32109', bgColor: '#252938', alertLevels: ['signal', 'storm'],            active: true },
  { id: 3, name: 'Rohini Sharma', initials: 'RS', relation: 'Colleague',   phone: '+91 76543 21098', bgColor: '#e8884a', alertLevels: ['storm'],                       active: false },
];

const DEFAULT_RECORDINGS = [
  { id: 1, name: 'rec_23may_9:41pm.m4a',  duration: '0:34' },
  { id: 2, name: 'rec_22may_7:12pm.m4a',  duration: '1:02' },
  { id: 3, name: 'rec_20may_11:28pm.m4a', duration: '0:18' },
];

export const MAP_PINS = [
  { x: '30%', y: '45%', type: 'safe',    label: 'FC Road',          note: 'Well lit, CCTV covered',        confirms: 22 },
  { x: '55%', y: '30%', type: 'safe',    label: 'Koregaon Park',    note: 'High footfall area',            confirms: 14 },
  { x: '70%', y: '60%', type: 'caution', label: 'Station Road',     note: 'Poorly lit after 9pm',          confirms: 8 },
  { x: '20%', y: '70%', type: 'caution', label: 'JM Road underpass',note: 'Suspicious activity reported',  confirms: 6 },
  { x: '45%', y: '65%', type: 'safe',    label: 'Viman Nagar',      note: 'Residential, safe at night',    confirms: 31 },
  { x: '80%', y: '25%', type: 'unsafe',  label: 'Isolated parking', note: 'Multiple incidents reported',   confirms: 19 },
];

const safeParse = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }) {
  const [userName, setUserName] = useState(() => localStorage.getItem('reins_userName') || 'Priya');
  const [contacts, setContacts] = useState(() => safeParse('reins_contacts', DEFAULT_CONTACTS));
  const [recordings, setRecordings] = useState(() => safeParse('reins_recordings', DEFAULT_RECORDINGS));

  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);

  const [journeyActive, setJourneyActive] = useState(false);
  const [journeyTimeRemaining, setJourneyTimeRemaining] = useState(24 * 60);

  const [activeShieldMode, setActiveShieldMode] = useState(null);
  const [disguiseMode, setDisguiseMode] = useState(false);

  const [toasts, setToasts] = useState([]);

  // ---- persistence ----
  useEffect(() => { localStorage.setItem('reins_userName', userName); }, [userName]);
  useEffect(() => { localStorage.setItem('reins_contacts', JSON.stringify(contacts)); }, [contacts]);
  useEffect(() => { localStorage.setItem('reins_recordings', JSON.stringify(recordings)); }, [recordings]);

  // ---- recording timer ----
  const recTimer = useRef(null);
  useEffect(() => {
    if (isRecording) {
      setRecordingDuration(0);
      recTimer.current = setInterval(() => setRecordingDuration((d) => d + 1), 1000);
    } else {
      clearInterval(recTimer.current);
    }
    return () => clearInterval(recTimer.current);
  }, [isRecording]);

  // ---- journey countdown ----
  const journeyTimer = useRef(null);
  useEffect(() => {
    if (journeyActive) {
      journeyTimer.current = setInterval(() => {
        setJourneyTimeRemaining((t) => (t > 0 ? t - 1 : 0));
      }, 1000);
    } else {
      clearInterval(journeyTimer.current);
    }
    return () => clearInterval(journeyTimer.current);
  }, [journeyActive]);

  // ---- toast api ----
  const toastId = useRef(0);
  const pushToast = (message, tone = 'navy') => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };
  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const addContact = (c) => {
    const palette = ['#081269', '#252938', '#e8884a', '#22c55e', '#ef4444'];
    setContacts((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: c.name,
        initials: c.name.trim().split(/\s+/).map((p) => p[0]?.toUpperCase()).slice(0, 2).join(''),
        relation: c.relation || 'Contact',
        phone: c.phone,
        bgColor: palette[prev.length % palette.length],
        alertLevels: c.alertLevels || ['whisper', 'signal', 'storm'],
        active: true,
      },
    ]);
  };

  const updateContact = (id, patch) => {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const startRecording = () => setIsRecording(true);
  const stopRecording = () => {
    if (isRecording) {
      const mm = Math.floor(recordingDuration / 60);
      const ss = (recordingDuration % 60).toString().padStart(2, '0');
      setRecordings((r) => [
        { id: Date.now(), name: `rec_${new Date().toISOString().slice(5,10).replace('-','')}_${mm}m${ss}s.m4a`, duration: `${mm}:${ss}` },
        ...r,
      ]);
    }
    setIsRecording(false);
  };

  const startJourney = (mins = 24) => {
    setJourneyTimeRemaining(mins * 60);
    setJourneyActive(true);
  };
  const stopJourney = () => setJourneyActive(false);

  const value = {
    userName, setUserName,
    contacts, setContacts, addContact, updateContact,
    recordings, setRecordings,
    isRecording, recordingDuration, startRecording, stopRecording,
    journeyActive, journeyTimeRemaining, startJourney, stopJourney,
    activeShieldMode, setActiveShieldMode,
    disguiseMode, setDisguiseMode,
    toasts, pushToast, removeToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
