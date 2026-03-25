import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForms } from '../context/FormContext';
import FieldRenderer from '../components/form/FieldRenderer';
import Toast from '../components/ui/Toast';
import './FormPreview.css';

export default function FormPreview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { forms } = useForms();
  const form = forms.find((f) => f.id === id);

  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null);

  if (!form) {
    return (
      <div className="preview-not-found">
        <div className="container" style={{ textAlign: 'center', paddingTop: '120px' }}>
          <h2>Form not found</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '8px' }}>
            This form may have been deleted.
          </p>
          <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '24px' }}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (fieldId, value) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
    if (errors[fieldId]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[fieldId];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    form.fields.forEach((field) => {
      if (field.required) {
        const val = values[field.id];
        if (!val || (Array.isArray(val) && val.length === 0)) {
          newErrors[field.id] = 'This field is required';
        }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setToast({ message: 'Form submitted successfully!', type: 'success' });
    }
  };

  const handleReset = () => {
    setValues({});
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="preview">
      <div className="container">
        <div className="preview-header animate-fade-in-up">
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <button className="btn btn-secondary" onClick={() => navigate(`/builder/${form.id}`)}>
            ✏️ Edit Form
          </button>
        </div>

        <div className="preview-card glass animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {submitted ? (
            <div className="preview-success">
              <div className="preview-success-icon">✓</div>
              <h2 className="preview-success-title">Thank You!</h2>
              <p className="preview-success-message">Your response has been recorded.</p>
              <button className="btn btn-secondary" onClick={handleReset}>
                Submit Another Response
              </button>
            </div>
          ) : (
            <>
              <div className="preview-form-header">
                <div className="preview-accent-bar" />
                <h1 className="preview-form-title">{form.title}</h1>
                {form.description && <p className="preview-form-desc">{form.description}</p>}
                {form.fields.some((f) => f.required) && (
                  <p className="preview-required-note">
                    <span className="preview-required-star">*</span> Indicates required question
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} className="preview-form-body">
                {form.fields.map((field) => (
                  <FieldRenderer
                    key={field.id}
                    field={field}
                    value={values[field.id]}
                    onChange={(val) => handleChange(field.id, val)}
                    error={errors[field.id]}
                  />
                ))}

                {form.fields.length > 0 && (
                  <div className="preview-form-actions">
                    <button type="submit" className="btn btn-primary btn-lg" id="submit-form-btn">
                      Submit
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={handleReset}>
                      Clear form
                    </button>
                  </div>
                )}

                {form.fields.length === 0 && (
                  <p className="preview-no-fields">
                    This form has no fields yet.{' '}
                    <Link to={`/builder/${form.id}`}>Add some fields</Link>
                  </p>
                )}
              </form>
            </>
          )}
        </div>
      </div>

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}
