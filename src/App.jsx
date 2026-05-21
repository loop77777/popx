import { Navigate, Route, Routes } from 'react-router-dom';
import MobileFrame from './components/MobileFrame';
import WelcomePage from './pages/WelcomePage';
import CreateAccountPage from './pages/CreateAccountPage';
import SignInPage from './pages/SignInPage';
import AccountSettingsPage from './pages/AccountSettingsPage';
import { getAuthState } from './utils/storage';

// Route guard for pages that should only be accessible after login.
function ProtectedRoute({ children }) {
  if (!getAuthState()) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

export default function App() {
  return (
    <div className="app-shell">
      <MobileFrame>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/create-account" element={<CreateAccountPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route
            path="/account-settings"
            element={
              <ProtectedRoute>
                <AccountSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MobileFrame>
    </div>
  );
}
