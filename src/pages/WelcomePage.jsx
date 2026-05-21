import { Link } from 'react-router-dom';

export default function WelcomePage() {
  return (
    <section className="page page-bottom">
      <h1 className="title">Welcome to PopX</h1>
      <p className="muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="stacked-actions">
        <Link className="btn btn-primary" to="/create-account">
          Create Account
        </Link>
        <Link className="btn btn-secondary" to="/signin">
          Already Registered? Login
        </Link>
      </div>
    </section>
  );
}
