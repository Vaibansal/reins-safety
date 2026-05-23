import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

const BUTTONS = [
  ['AC', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function DisguiseCalculator() {
  const { setDisguiseMode, pushToast } = useApp();
  const [display, setDisplay] = useState('0');
  const [pending, setPending] = useState(null); // { op, value }
  const [justEvaluated, setJustEvaluated] = useState(false);
  const equalsClicksRef = useRef([]);

  const calc = (a, b, op) => {
    const x = parseFloat(a), y = parseFloat(b);
    if (Number.isNaN(x) || Number.isNaN(y)) return '0';
    let r = 0;
    if (op === '+') r = x + y;
    if (op === '−') r = x - y;
    if (op === '×') r = x * y;
    if (op === '÷') r = y === 0 ? 0 : x / y;
    return String(+r.toFixed(8));
  };

  const handlePress = (b) => {
    if (b === 'AC') {
      setDisplay('0'); setPending(null); setJustEvaluated(false);
      return;
    }
    if (b === '+/-') {
      setDisplay((d) => (d.startsWith('-') ? d.slice(1) : d === '0' ? '0' : '-' + d));
      return;
    }
    if (b === '%') {
      setDisplay((d) => String(+(parseFloat(d) / 100).toFixed(8)));
      return;
    }
    if (['+', '−', '×', '÷'].includes(b)) {
      if (pending) {
        const r = calc(pending.value, display, pending.op);
        setDisplay(r);
        setPending({ op: b, value: r });
      } else {
        setPending({ op: b, value: display });
      }
      setJustEvaluated(true);
      return;
    }
    if (b === '=') {
      // ---- secret unlock: 5 fast presses ----
      const now = Date.now();
      equalsClicksRef.current = [...equalsClicksRef.current, now].filter((t) => now - t < 2200);
      if (equalsClicksRef.current.length >= 5) {
        equalsClicksRef.current = [];
        setDisguiseMode(false);
        pushToast('Disguise off — welcome back', 'safe');
        return;
      }

      if (pending) {
        const r = calc(pending.value, display, pending.op);
        setDisplay(r);
        setPending(null);
        setJustEvaluated(true);
      }
      return;
    }
    // digit / dot
    if (b === '.') {
      if (display.includes('.')) return;
      setDisplay(display + '.');
      setJustEvaluated(false);
      return;
    }
    if (justEvaluated) {
      setDisplay(b);
      setJustEvaluated(false);
    } else {
      setDisplay(display === '0' ? b : display + b);
    }
  };

  const opActive = pending?.op;

  const btnStyle = (b) => {
    const isOp = ['+', '−', '×', '÷', '='].includes(b);
    const isFn = ['AC', '+/-', '%'].includes(b);
    let bg = '#333333', fg = '#ffffff';
    if (isFn) { bg = '#a5a5a5'; fg = '#000000'; }
    if (isOp) { bg = '#ff9f0a'; fg = '#ffffff'; }
    if (isOp && opActive === b && !justEvaluated) { bg = '#ffffff'; fg = '#ff9f0a'; }
    return {
      background: bg, color: fg,
      borderRadius: 999, height: 72, flex: 1,
      fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: 26,
      transition: 'transform 0.1s ease',
    };
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '24px 16px 32px',
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: 16 }}>
        <span
          style={{
            color: '#ffffff',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 300,
            fontSize: display.length > 9 ? 56 : 80,
            letterSpacing: -2,
            lineHeight: 1,
          }}
        >
          {display}
        </span>
      </div>

      <div className="flex flex-col" style={{ gap: 12 }}>
        {BUTTONS.map((row, ri) => (
          <div key={ri} className="flex" style={{ gap: 12 }}>
            {row.map((b) => (
              <button
                key={b}
                onClick={() => handlePress(b)}
                style={{
                  ...btnStyle(b),
                  flex: b === '0' ? 2.13 : 1,
                  borderRadius: b === '0' ? 999 : '50%',
                  width: b === '0' ? undefined : 72,
                  textAlign: b === '0' ? 'left' : 'center',
                  paddingLeft: b === '0' ? 28 : 0,
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.95)')}
                onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {b}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
