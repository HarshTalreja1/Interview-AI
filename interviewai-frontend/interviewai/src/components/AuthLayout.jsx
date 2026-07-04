import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import './AuthLayout.css';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'history', label: 'Interview History' },
  { key: 'profile', label: 'Profile' },
];

export default function AuthLayout({ active, onNavigate, children }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = (user?.name || '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
  };

  return (
    <div className="auth-layout">
      <nav className="topnav">
        <button className="topnav__brand" onClick={() => onNavigate('dashboard')}>
          <span className="topnav__mark" aria-hidden="true" />
          InterviewAI
        </button>

        <ul className="topnav__links">
          {NAV_ITEMS.map((item) => (
            <li key={item.key}>
              <button
                className={`topnav__link ${active === item.key ? 'topnav__link--active' : ''}`}
                onClick={() => onNavigate(item.key)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="topnav__account">
          <button
            className="topnav__avatar"
            onClick={() => setMenuOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            {initials}
          </button>
          {menuOpen && (
            <div className="topnav__menu" role="menu">
              <div className="topnav__menu-user">
                <p className="topnav__menu-name">{user?.name}</p>
                <p className="topnav__menu-email">{user?.email}</p>
              </div>
              <button
                className="topnav__menu-item"
                onClick={() => { setMenuOpen(false); onNavigate('profile'); }}
              >
                Profile
              </button>
              <button className="topnav__menu-item topnav__menu-item--danger" onClick={handleLogout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>

      {children}
    </div>
  );
}
