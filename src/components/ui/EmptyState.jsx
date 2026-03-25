import './EmptyState.css';

export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state animate-fade-in-up">
      <div className="empty-state-icon">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <rect x="10" y="14" width="60" height="52" rx="8" stroke="#6c5ce7" strokeWidth="2" opacity="0.3" />
          <rect x="18" y="26" width="28" height="4" rx="2" fill="#6c5ce7" opacity="0.4" />
          <rect x="18" y="34" width="44" height="3" rx="1.5" fill="#a29bfe" opacity="0.25" />
          <rect x="18" y="41" width="44" height="3" rx="1.5" fill="#a29bfe" opacity="0.25" />
          <rect x="18" y="48" width="30" height="3" rx="1.5" fill="#a29bfe" opacity="0.25" />
          <circle cx="60" cy="58" r="14" fill="#0f0f1a" stroke="#00cec9" strokeWidth="2" />
          <path d="M55 58h10M60 53v10" stroke="#00cec9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}
