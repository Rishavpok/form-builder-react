import { FIELD_TYPES } from '../../utils/helpers';
import './FieldEditor.css';

export default function FieldEditor({ field, onChange, onDelete, dragHandleProps }) {
  const meta = FIELD_TYPES.find((f) => f.type === field.type);
  const hasOptions = ['multiple_choice', 'checkboxes', 'dropdown'].includes(field.type);

  const update = (key, value) => {
    onChange({ ...field, [key]: value });
  };

  const updateOption = (index, value) => {
    const opts = [...field.options];
    opts[index] = value;
    update('options', opts);
  };

  const addOption = () => {
    update('options', [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`]);
  };

  const removeOption = (index) => {
    update('options', field.options.filter((_, i) => i !== index));
  };

  return (
    <div className="field-editor glass">
      <div className="field-editor-header">
        <span className="field-editor-drag" {...dragHandleProps} title="Drag to reorder">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="6" r="1.5" fill="currentColor" />
            <circle cx="15" cy="6" r="1.5" fill="currentColor" />
            <circle cx="9" cy="12" r="1.5" fill="currentColor" />
            <circle cx="15" cy="12" r="1.5" fill="currentColor" />
            <circle cx="9" cy="18" r="1.5" fill="currentColor" />
            <circle cx="15" cy="18" r="1.5" fill="currentColor" />
          </svg>
        </span>
        <span className="field-editor-type-badge">
          <span className="field-editor-type-icon">{meta?.icon}</span>
          {meta?.label}
        </span>
        <div className="field-editor-right">
          <div className="toggle-wrapper">
            <span className="field-editor-label-sm">Required</span>
            <div
              className={`toggle ${field.required ? 'active' : ''}`}
              onClick={() => update('required', !field.required)}
            />
          </div>
          <button
            className="btn-ghost field-editor-delete"
            onClick={onDelete}
            title="Delete field"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="field-editor-body">
        <div className="field-editor-row">
          <label className="field-editor-label">Label</label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => update('label', e.target.value)}
            placeholder="Field label"
          />
        </div>

        {!hasOptions && field.type !== 'date' && (
          <div className="field-editor-row">
            <label className="field-editor-label">Placeholder</label>
            <input
              type="text"
              value={field.placeholder || ''}
              onChange={(e) => update('placeholder', e.target.value)}
              placeholder="Placeholder text"
            />
          </div>
        )}

        {hasOptions && (
          <div className="field-editor-options">
            <label className="field-editor-label">Options</label>
            {field.options?.map((opt, i) => (
              <div key={i} className="field-editor-option-row">
                <span className="field-editor-option-bullet">
                  {field.type === 'checkboxes' ? '☐' : field.type === 'multiple_choice' ? '○' : `${i + 1}.`}
                </span>
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => updateOption(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                />
                {field.options.length > 1 && (
                  <button className="btn-ghost" onClick={() => removeOption(i)} title="Remove option">✕</button>
                )}
              </div>
            ))}
            <button className="btn btn-secondary field-editor-add-option" onClick={addOption}>
              + Add Option
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
