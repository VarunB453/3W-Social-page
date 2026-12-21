import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/auth-context';
import './Header.css';

function Header() {
  const { user } = useAuth();
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }

  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="header-logo">Social</h1>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to night mode' : 'Switch to day mode'}
            title={theme === 'light' ? 'Switch to night mode' : 'Switch to day mode'}
          >
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5 8.6 8.6 0 1 0 20.5 14.6z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
              </svg>
            )}
          </button>

          <div className="header-avatar-wrap" title={user?.username || 'Profile'}>
            <div className="header-avatar">
              <div className="avatar-inner">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="17" r="7" fill="#fde68a" />
                  <path
                    d="M11 39c0-7.6 5.8-12.5 13-12.5S37 31.4 37 39v2H11v-2z"
                    fill="#4f6ef7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
