import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForms } from '../context/FormContext';
import { createForm } from '../utils/helpers';
import FormCard from '../components/ui/FormCard';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import Toast from '../components/ui/Toast';
import './Dashboard.css';

export default function Dashboard() {
  const { forms, dispatch } = useForms();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const filtered = forms.filter(
    (f) =>
      f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    const form = createForm();
    dispatch({ type: 'CREATE_FORM', payload: form });
    navigate(`/builder/${form.id}`);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      dispatch({ type: 'DELETE_FORM', payload: deleteTarget.id });
      setToast({ message: `"${deleteTarget.title}" deleted`, type: 'success' });
      setDeleteTarget(null);
    }
  };

  return (
    <div className="dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header animate-fade-in-up">
          <div>
            <h1 className="dashboard-title">My Forms</h1>
            <p className="dashboard-subtitle">
              {forms.length} form{forms.length !== 1 ? 's' : ''} created
            </p>
          </div>
          <button className="btn btn-primary" onClick={handleCreate} id="create-form-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Create Form
          </button>
        </div>

        {/* Search */}
        {forms.length > 0 && (
          <div className="dashboard-search animate-fade-in-up" style={{ animationDelay: '80ms' }}>
            <svg className="dashboard-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search forms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="dashboard-search-input"
              id="search-forms-input"
            />
          </div>
        )}

        {/* Grid or empty */}
        {filtered.length > 0 ? (
          <div className="dashboard-grid stagger-children">
            {filtered.map((form) => (
              <FormCard key={form.id} form={form} onDelete={setDeleteTarget} />
            ))}
          </div>
        ) : forms.length > 0 ? (
          <EmptyState
            title="No results"
            message={`No forms matching "${search}"`}
          />
        ) : (
          <EmptyState
            title="No forms yet"
            message="Create your first form and start collecting responses."
            action={
              <button className="btn btn-primary" onClick={handleCreate}>
                Create Your First Form
              </button>
            }
          />
        )}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <Modal
          title="Delete Form"
          message={`Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`}
          confirmLabel="Delete"
          danger
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Toast */}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}
