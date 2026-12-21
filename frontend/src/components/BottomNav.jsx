import { useState } from 'react';
import './BottomNav.css';

function BottomNav() {
  const [active, setActive] = useState('social');

  const items = [
    {
      id: 'home',
      label: 'Home',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 23 24 7l18 16" />
          <path d="M10 20v20h28V20" />
          <path d="M17 40V28h7v12" />
          <path d="M29 21h5v7h-5z" />
          <path d="M32 13V8h4v9" />
        </svg>
      ),
    },
    {
      id: 'tasks',
      label: 'Tasks',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="11" y="9" width="26" height="34" rx="3" />
          <rect x="18" y="5" width="12" height="7" rx="2" fill="currentColor" stroke="none" />
          <path d="m17 20 3 3 5-5" />
          <path d="M28 21h5" />
          <path d="m17 29 3 3 5-5" />
          <path d="M28 30h5" />
          <path d="M17 37h4" />
          <path d="M28 37h5" />
        </svg>
      ),
    },
    {
      id: 'social',
      label: 'Social',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="23" r="17" />
          <path d="M7 23h34" />
          <path d="M24 6c-8 9-8 25 0 34" />
          <path d="M24 6c8 9 8 25 0 34" />
          <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
          <circle cx="16.5" cy="27" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="31.5" cy="27" r="2.4" fill="currentColor" stroke="none" />
          <path d="M12 36c1.2-4.2 4.8-5.6 8-5.6" strokeWidth="2.2" />
          <path d="M36 36c-1.2-4.2-4.8-5.6-8-5.6" strokeWidth="2.2" />
        </svg>
      ),
    },
    {
      id: 'leaderboard',
      label: 'Leader Board',
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="5" y="27" width="11" height="14" rx="1.2" fill="#22c55e" />
          <rect x="19" y="19" width="11" height="22" rx="1.2" fill="#f97316" />
          <rect x="32" y="29" width="11" height="12" rx="1.2" fill="#22c55e" />
          <path d="m24.5 5 2.3 4.7 5.2.8-3.8 3.7.9 5.2-4.6-2.4-4.6 2.4.9-5.2-3.8-3.7 5.2-.8z" fill="#facc15" />
          <text x="10.5" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">2</text>
          <text x="24.5" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">1</text>
          <text x="37.5" y="38.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">3</text>
        </svg>
      ),
    },
    {
      id: 'chat',
      label: 'Chat',
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M24 7C13.5 7 5 14.3 5 23.3c0 5 2.5 9.4 6.5 12.3L9 43l8-4.3c2.2.6 4.6 1 7 1 10.5 0 19-7.3 19-16.4S34.5 7 24 7z"
            fill="currentColor"
          />
          <circle cx="16" cy="23.5" r="2.6" fill="#0b1220" />
          <circle cx="24" cy="23.5" r="2.6" fill="#0b1220" />
          <circle cx="32" cy="23.5" r="2.6" fill="#0b1220" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`nav-btn ${active === item.id ? 'active' : ''}`}
          onClick={() => setActive(item.id)}
          aria-current={active === item.id ? 'page' : undefined}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
