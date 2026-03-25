import { Link } from 'react-router-dom';
import './LandingPage.css';

const FEATURES = [
  {
    icon: '🎨',
    title: 'Dynamic Builder',
    desc: 'Drag-and-drop fields, customize labels, add options — build any form in seconds.',
  },
  {
    icon: '📂',
    title: 'Form History',
    desc: 'All your forms are saved automatically. Browse, search, and manage with ease.',
  },
  {
    icon: '✏️',
    title: 'Edit Anytime',
    desc: 'Revisit and update any form whenever you need. Nothing is set in stone.',
  },
  {
    icon: '🗑️',
    title: 'Clean Up',
    desc: 'Delete entire forms or individual fields — you\'re always in control.',
  },
  {
    icon: '👁️',
    title: 'Live Preview',
    desc: 'See exactly how your form looks in real-time as you build it.',
  },
  {
    icon: '⚡',
    title: 'No Setup Required',
    desc: 'No accounts, no servers. Just open and start building immediately.',
  },
];

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
        </div>
        <div className="hero-content container">
          <div className="hero-badge animate-fade-in-up">
            <span className="hero-badge-dot" />
            Open Source Form Builder
          </div>
          <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Build Beautiful Forms<br />
            <span className="hero-title-gradient">In Seconds</span>
          </h1>
          <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Create, customize, and manage dynamic forms with an intuitive drag-and-drop builder.
            No sign-up needed — your data stays in your browser.
          </p>
          <div className="hero-actions animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <Link to="/dashboard" className="btn btn-primary btn-lg hero-cta">
              Start Building
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link to="/dashboard" className="btn btn-secondary btn-lg">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Everything You Need</h2>
          <p className="section-subtitle">
            A powerful toolkit for creating and managing forms — no complexity, just results.
          </p>
          <div className="features-grid stagger-children">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card glass">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card glass">
            <h2 className="cta-title">Ready to build your first form?</h2>
            <p className="cta-desc">Jump right in — no sign-up, no setup, no limits.</p>
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Get Started Free →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
