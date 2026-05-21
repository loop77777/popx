import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, saveUser, setAuthState } from '../utils/storage';

const INITIAL_CREDENTIALS = { email: '', password: '' };

export default function SignInPage() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState(INITIAL_CREDENTIALS);

  const isValid = credentials.email.trim() && credentials.password.trim();

  const onChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;

    const storedUser = getUser();
    const profile = {
      fullName: storedUser.fullName || 'Marry Doe',
      email: credentials.email.trim(),
      company: storedUser.company || '',
      phone: storedUser.phone || ''
    };

    saveUser(profile);
    setAuthState(true);
    navigate('/account-settings');
  };

  return (
    <section className="page">
      <h2 className="title">Signin to your PopX account</h2>
      <p className="muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <form className="form signin-form" onSubmit={onSubmit}>
        <label className="field">
          <span>Email Address</span>
          <input
            type="email"
            name="email"
            value={credentials.email}
            onChange={onChange}
            placeholder="Enter email address"
            autoComplete="email"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={onChange}
            placeholder="Enter password"
            autoComplete="current-password"
          />
        </label>

        <button className="btn btn-signin" type="submit" disabled={!isValid}>
          Login
        </button>
      </form>
    </section>
  );
}
