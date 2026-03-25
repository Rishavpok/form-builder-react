import { useNavigate } from 'react-router-dom';
import { timeSince } from '../../utils/helpers';
import './FormCard.css';

export default function FormCard({ form, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="form-card glass">
      <div className="form-card-header">
        <div className="form-card-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>
        <div className="form-card-actions">
          <button
            className="btn-ghost form-card-action"
            title="Edit"
            onClick={() => navigate(`/builder/${form.id}`)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            className="btn-ghost form-card-action form-card-action-delete"
            title="Delete"
            onClick={() => onDelete(form)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="form-card-body" onClick={() => navigate(`/builder/${form.id}`)}>
        <h3 className="form-card-title">{form.title || 'Untitled Form'}</h3>
        {form.description && (
          <p className="form-card-desc">{form.description}</p>
        )}
      </div>

      <div className="form-card-footer">
        <span className="badge">{form.fields.length} field{form.fields.length !== 1 ? 's' : ''}</span>
        <span className="form-card-time">{timeSince(form.updatedAt)}</span>
      </div>

      <button
        className="form-card-preview-btn"
        onClick={() => navigate(`/preview/${form.id}`)}
      >
        Preview →
      </button>
    </div>
  );
}
