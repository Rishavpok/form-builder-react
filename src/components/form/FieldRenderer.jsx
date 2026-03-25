import './FieldRenderer.css';

export default function FieldRenderer({ field, value, onChange, error }) {
  const renderInput = () => {
    switch (field.type) {
      case 'short_text':
        return (
          <input
            type="text"
            placeholder={field.placeholder || 'Your answer'}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'input-error' : ''}
          />
        );

      case 'paragraph':
        return (
          <textarea
            placeholder={field.placeholder || 'Your answer'}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            rows={3}
            className={error ? 'input-error' : ''}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            placeholder={field.placeholder || '0'}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'input-error' : ''}
          />
        );

      case 'date':
        return (
          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'input-error' : ''}
          />
        );

      case 'multiple_choice':
        return (
          <div className="field-renderer-options">
            {field.options?.map((opt, i) => (
              <label key={i} className="field-renderer-radio">
                <input
                  type="radio"
                  name={`field-${field.id}`}
                  checked={value === opt}
                  onChange={() => onChange(opt)}
                />
                <span className="field-renderer-radio-custom" />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        );

      case 'checkboxes':
        return (
          <div className="field-renderer-options">
            {field.options?.map((opt, i) => {
              const checked = Array.isArray(value) && value.includes(opt);
              return (
                <label key={i} className="field-renderer-checkbox">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const vals = Array.isArray(value) ? [...value] : [];
                      if (checked) {
                        onChange(vals.filter((v) => v !== opt));
                      } else {
                        onChange([...vals, opt]);
                      }
                    }}
                  />
                  <span className="field-renderer-checkbox-custom" />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        );

      case 'dropdown':
        return (
          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'input-error' : ''}
          >
            <option value="">Select an option</option>
            {field.options?.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`field-renderer ${error ? 'field-renderer-error' : ''}`}>
      <label className="field-renderer-label">
        {field.label}
        {field.required && <span className="field-renderer-required">*</span>}
      </label>
      {renderInput()}
      {error && <p className="field-renderer-error-text">{error}</p>}
    </div>
  );
}
