import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomeScreen from './screens/HomeScreen.jsx';
import JourneyGuard from './screens/JourneyGuard.jsx';
import GuardianShield from './screens/GuardianShield.jsx';
import SafeMap from './screens/SafeMap.jsx';
import MyCircle from './screens/MyCircle.jsx';
import BottomNav from './components/BottomNav.jsx';
import ToastSystem from './components/ToastSystem.jsx';
import RecordingIndicator from './components/RecordingIndicator.jsx';
import Onboarding from './Onboarding.jsx';
import DisguiseCalculator from './components/DisguiseCalculator.jsx';
import { useApp } from './context/AppContext.jsx';

export default function App() {
  const location = useLocation();
  const { isRecording, disguiseMode } = useApp();
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem('reins_onboarded') === '1'
  );

  // make sure body color is right when not on shield screen
  useEffect(() => {
    if (location.pathname !== '/shield') document.body.style.background = '#f4a261';
  }, [location.pathname]);

  if (disguiseMode) return <DisguiseCalculator />;

  if (!onboarded) return <Onboarding onDone={() => setOnboarded(true)} />;

  return (
    <div
      style={{
        position: 'relative',
        maxWidth: 480,
        margin: '0 auto',
        minHeight: '100vh',
        paddingBottom: 104,
        background: location.pathname === '/shield' ? '#081269' : '#f4a261',
        transition: 'background 0.3s ease',
      }}
    >
      <AnimatePresence>
        {isRecording && <RecordingIndicator />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"        element={<HomeScreen />} />
          <Route path="/journey" element={<JourneyGuard />} />
          <Route path="/shield"  element={<GuardianShield />} />
          <Route path="/map"     element={<SafeMap />} />
          <Route path="/circle"  element={<MyCircle />} />
          <Route path="*"        element={<HomeScreen />} />
        </Routes>
      </AnimatePresence>

      <BottomNav />
      <ToastSystem />
    </div>
  );
}
