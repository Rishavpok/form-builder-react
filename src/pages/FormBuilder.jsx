import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useForms } from '../context/FormContext';
import { createForm, createField, FIELD_TYPES } from '../utils/helpers';
import FieldEditor from '../components/form/FieldEditor';
import FieldRenderer from '../components/form/FieldRenderer';
import Toast from '../components/ui/Toast';
import Modal from '../components/ui/Modal';
import './FormBuilder.css';

export default function FormBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { forms, dispatch } = useForms();

  const [form, setForm] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteFieldId, setDeleteFieldId] = useState(null);
  const [showFieldMenu, setShowFieldMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');

  useEffect(() => {
    if (id) {
      const existing = forms.find((f) => f.id === id);
      if (existing) {
        setForm({ ...existing });
      } else {
        navigate('/dashboard');
      }
    } else {
      const newForm = createForm();
      dispatch({ type: 'CREATE_FORM', payload: newForm });
      navigate(`/builder/${newForm.id}`, { replace: true });
    }
  }, [id]);

  const save = useCallback(() => {
    if (form) {
      dispatch({ type: 'UPDATE_FORM', payload: form });
      setToast({ message: 'Form saved successfully!', type: 'success' });
    }
  }, [form, dispatch]);

  const addField = (type) => {
    const field = createField(type);
    setForm((prev) => ({ ...prev, fields: [...prev.fields, field] }));
    setShowFieldMenu(false);
  };

  const updateField = (updatedField) => {
    setForm((prev) => ({
      ...prev,
      fields: prev.fields.map((f) => (f.id === updatedField.id ? updatedField : f)),
    }));
  };

  const confirmDeleteField = () => {
    setForm((prev) => ({
      ...prev,
      fields: prev.fields.filter((f) => f.id !== deleteFieldId),
    }));
    setDeleteFieldId(null);
    setToast({ message: 'Field deleted', type: 'success' });
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const fields = [...form.fields];
    const [moved] = fields.splice(result.source.index, 1);
    fields.splice(result.destination.index, 0, moved);
    setForm((prev) => ({ ...prev, fields }));
  };

  if (!form) return null;

  return (
    <div className="builder">
      <div className="builder-topbar">
        <div className="container builder-topbar-inner">
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <div className="builder-topbar-tabs">
            <button
              className={`builder-tab ${activeTab === 'editor' ? 'active' : ''}`}
              onClick={() => setActiveTab('editor')}
            >
              Editor
            </button>
            <button
              className={`builder-tab ${activeTab === 'preview' ? 'active' : ''}`}
              onClick={() => setActiveTab('preview')}
            >
              Preview
            </button>
          </div>
          <button className="btn btn-primary" onClick={save} id="save-form-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            Save
          </button>
        </div>
      </div>

      <div className="builder-body container">
        {/* Editor Panel */}
        <div className={`builder-editor ${activeTab === 'editor' ? '' : 'builder-panel-hidden'}`}>
          {/* Title & description */}
          <div className="builder-meta glass">
            <input
              className="builder-title-input"
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Form Title"
              id="form-title-input"
            />
            <textarea
              className="builder-desc-input"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Form description (optional)"
              rows={2}
              id="form-description-input"
            />
          </div>

          {/* Fields */}
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="fields">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="builder-fields">
                  {form.fields.map((field, index) => (
                    <Draggable key={field.id} draggableId={field.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`builder-field-wrap ${snapshot.isDragging ? 'dragging' : ''}`}
                        >
                          <FieldEditor
                            field={field}
                            onChange={updateField}
                            onDelete={() => setDeleteFieldId(field.id)}
                            dragHandleProps={provided.dragHandleProps}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          {/* Add field */}
          <div className="builder-add-section">
            <button
              className="btn btn-secondary builder-add-btn"
              onClick={() => setShowFieldMenu(!showFieldMenu)}
              id="add-field-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Field
            </button>

            {showFieldMenu && (
              <div className="field-menu glass animate-fade-in">
                {FIELD_TYPES.map((ft) => (
                  <button
                    key={ft.type}
                    className="field-menu-item"
                    onClick={() => addField(ft.type)}
                  >
                    <span className="field-menu-icon">{ft.icon}</span>
                    <span>{ft.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {form.fields.length === 0 && (
            <div className="builder-empty">
              <p>Click <strong>"Add Field"</strong> to start building your form</p>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className={`builder-preview ${activeTab === 'preview' ? '' : 'builder-panel-hidden-mobile'}`}>
          <div className="builder-preview-card glass">
            <div className="builder-preview-header">
              <div className="builder-preview-bar" />
              <h2 className="builder-preview-title">{form.title || 'Untitled Form'}</h2>
              {form.description && <p className="builder-preview-desc">{form.description}</p>}
            </div>
            {form.fields.length > 0 ? (
              <div className="builder-preview-fields">
                {form.fields.map((field) => (
                  <FieldRenderer key={field.id} field={field} value="" onChange={() => {}} />
                ))}
              </div>
            ) : (
              <p className="builder-preview-empty">Your form preview will appear here</p>
            )}
          </div>
        </div>
      </div>

      {/* Delete field modal */}
      {deleteFieldId && (
        <Modal
          title="Delete Field"
          message="Are you sure you want to remove this field from your form?"
          confirmLabel="Delete"
          danger
          onConfirm={confirmDeleteField}
          onCancel={() => setDeleteFieldId(null)}
        />
      )}

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}
