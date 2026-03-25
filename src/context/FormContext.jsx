import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadForms, saveForms } from '../utils/helpers';

const FormContext = createContext();

function formReducer(state, action) {
  let newState;

  switch (action.type) {
    case 'LOAD_FORMS':
      return { ...state, forms: action.payload };

    case 'CREATE_FORM':
      newState = { ...state, forms: [action.payload, ...state.forms] };
      break;

    case 'UPDATE_FORM':
      newState = {
        ...state,
        forms: state.forms.map((f) =>
          f.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date().toISOString() }
            : f
        ),
      };
      break;

    case 'DELETE_FORM':
      newState = {
        ...state,
        forms: state.forms.filter((f) => f.id !== action.payload),
      };
      break;

    default:
      return state;
  }

  saveForms(newState.forms);
  return newState;
}

export function FormProvider({ children }) {
  const [state, dispatch] = useReducer(formReducer, { forms: [] });

  useEffect(() => {
    dispatch({ type: 'LOAD_FORMS', payload: loadForms() });
  }, []);

  return (
    <FormContext.Provider value={{ forms: state.forms, dispatch }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForms() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useForms must be used within FormProvider');
  return ctx;
}
