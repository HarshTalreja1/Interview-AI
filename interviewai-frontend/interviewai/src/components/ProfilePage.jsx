import AuthLayout from './AuthLayout.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import './ProfilePage.css';

export default function ProfilePage({ onNavigate }) {
  const { user, logout } = useAuth();

  const initials = (user?.name || '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
    : '—';

  const handleLogout = async () => {
    await logout();
  };

  return (
    <AuthLayout active="profile" onNavigate={onNavigate}>
      <main className="profile">
        <h1>Profile</h1>

        <div className="profile-card">
          <div className="profile-card__avatar">{initials}</div>
          <div>
            <p className="profile-card__name">{user?.name}</p>
            <p className="profile-card__email">{user?.email}</p>
          </div>
        </div>

        <div className="profile-fields">
          <div className="profile-field">
            <span className="profile-field__label">Full name</span>
            <span className="profile-field__value">{user?.name}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field__label">Email</span>
            <span className="profile-field__value">{user?.email}</span>
          </div>
          <div className="profile-field">
            <span className="profile-field__label">Member since</span>
            <span className="profile-field__value">{memberSince}</span>
          </div>
        </div>

        <button className="btn btn--danger-outline profile-logout" onClick={handleLogout}>
          Log out
        </button>
      </main>
    </AuthLayout>
  );
}
