import { NavLink, useLocation } from 'react-router-dom';
import { Home, MapPin, Shield, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const items = [
  { to: '/',        icon: Home,   label: 'Home' },
  { to: '/map',     icon: MapPin, label: 'Map' },
  { to: '/shield',  icon: Shield, label: 'Shield' },
  { to: '/circle',  icon: Users,  label: 'Circle' },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        background: '#252938',
        borderRadius: '24px 24px 0 0',
        padding: '12px 20px 20px',
        zIndex: 40,
        boxShadow: '0 -10px 30px rgba(8,18,105,0.18)',
      }}
    >
      <ul className="flex items-stretch justify-between">
        {items.map((it) => {
          const isActive = it.to === '/' ? pathname === '/' : pathname.startsWith(it.to);
          const Icon = it.icon;
          const color = isActive ? '#f4a261' : 'rgba(244,162,97,0.35)';
          return (
            <li key={it.to} style={{ flex: 1 }}>
              <NavLink
                to={it.to}
                className="flex flex-col items-center justify-center"
                style={{ gap: 4, position: 'relative', textDecoration: 'none' }}
              >
                <Icon size={20} color={color} strokeWidth={2.2} />
                <span
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontWeight: 500,
                    fontSize: 10,
                    color,
                    letterSpacing: 0.4,
                  }}
                >
                  {it.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    style={{
                      width: 4, height: 4, borderRadius: '50%',
                      background: '#f4a261',
                      marginTop: 2,
                    }}
                  />
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
