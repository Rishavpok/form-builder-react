import { v4 as uuidv4 } from 'uuid';

export const FIELD_TYPES = [
  { type: 'short_text', label: 'Short Text', icon: '✏️' },
  { type: 'paragraph', label: 'Paragraph', icon: '📝' },
  { type: 'multiple_choice', label: 'Multiple Choice', icon: '🔘' },
  { type: 'checkboxes', label: 'Checkboxes', icon: '☑️' },
  { type: 'dropdown', label: 'Dropdown', icon: '📋' },
  { type: 'date', label: 'Date', icon: '📅' },
  { type: 'number', label: 'Number', icon: '🔢' },
];

export function createField(type) {
  const base = {
    id: uuidv4(),
    type,
    label: '',
    placeholder: '',
    required: false,
  };

  const needsOptions = ['multiple_choice', 'checkboxes', 'dropdown'];
  if (needsOptions.includes(type)) {
    base.options = ['Option 1', 'Option 2'];
  }

  const meta = FIELD_TYPES.find((f) => f.type === type);
  base.label = meta ? meta.label : 'Field';

  return base;
}

export function createForm() {
  return {
    id: uuidv4(),
    title: 'Untitled Form',
    description: '',
    fields: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const STORAGE_KEY = 'formbuilder_forms';

export function loadForms() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveForms(forms) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forms));
}

export function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function timeSince(iso) {
  const seconds = Math.floor((new Date() - new Date(iso)) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
  }
  return 'Just now';
}
