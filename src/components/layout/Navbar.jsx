import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="10" height="10" rx="3" fill="#6c5ce7" />
              <rect x="16" y="2" width="10" height="10" rx="3" fill="#a29bfe" opacity="0.7" />
              <rect x="2" y="16" width="10" height="10" rx="3" fill="#a29bfe" opacity="0.7" />
              <rect x="16" y="16" width="10" height="10" rx="3" fill="#00cec9" opacity="0.5" />
            </svg>
          </span>
          <span className="navbar-title">FormCraft</span>
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className={`navbar-link ${location.pathname.startsWith('/dashboard') ? 'active' : ''}`}
          >
            Dashboard
          </Link>
        </div>

        <Link to="/dashboard" className="btn btn-primary btn-nav-cta">
          Get Started
        </Link>
      </div>
    </nav>
  );
}
