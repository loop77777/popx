import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearSession, getUser } from '../utils/storage';

export default function AccountSettingsPage() {
  const navigate = useNavigate();

  // Memoized read avoids repeated parsing on every render.
  const user = useMemo(() => {
    const saved = getUser();
    return {
      fullName: saved.fullName || 'Marry Doe',
      email: saved.email || 'marrydoe@gmail.com'
    };
  }, []);

  const logout = () => {
    clearSession();
    navigate('/signin');
  };

  return (
    <section className="page page-muted">
      <header className="topbar">Account Settings</header>

      <div className="profile-card">
        <div className="avatar-wrap">
          <img
            className="avatar"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
            alt="Profile"
          />
          <span className="camera-badge">+</span>
        </div>

        <div>
          <h3>{user.fullName}</h3>
          <p>{user.email}</p>
        </div>
      </div>

      <p className="description">
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
        labore et dolore magna aliquyam erat, sed diam
      </p>

      <button className="btn btn-secondary logout" onClick={logout} type="button">
        Logout
      </button>
    </section>
  );
}
