import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <p className="footer-brand">
          <span className="footer-logo-text">FormCraft</span>
          <span className="footer-sep">·</span>
          <span className="footer-tagline">Build beautiful forms in seconds</span>
        </p>
        <p className="footer-copy">© 2026 FormCraft. All rights reserved.</p>
      </div>
    </footer>
  );
}
