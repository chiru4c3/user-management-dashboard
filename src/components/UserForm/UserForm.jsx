import { useState, useMemo } from 'react';
import Modal from '../Modal/Modal';
import useForm from '../../hooks/useForm';
import { validateUser } from '../../utils/validation';
import { EMPTY_USER } from '../../constants';
import './UserForm.css';

const FORM_FIELDS = [
  { name: 'firstName', label: 'First Name', type: 'text', required: true },
  { name: 'lastName', label: 'Last Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'department', label: 'Department', type: 'text', required: true },
];

const UserForm = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [submitting, setSubmitting] = useState(false);
  const isEditing = Boolean(initialData);

  const formInitialValues = useMemo(() => {
    if (!initialData) return EMPTY_USER;
    return {
      firstName: initialData.firstName || '',
      lastName: initialData.lastName || '',
      email: initialData.email || '',
      department: initialData.department || '',
    };
  }, [initialData]);

  const {
    values, errors, touched, isValid,
    handleChange, handleBlur, validateAll, validateField,
  } = useForm(formInitialValues, validateUser);

  const handleFieldBlur = (e) => {
    handleBlur(e);
    validateField(e.target.name);
  };

  const handleFieldChange = (e) => {
    handleChange(e);
    if (touched[e.target.name]) {
      validateField(e.target.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setSubmitting(true);
    await onSubmit(values);
    setSubmitting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabelledBy="form-title">
      <div className="form-header">
        <h3 id="form-title">{isEditing ? 'Edit User' : 'Add New User'}</h3>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close form" type="button">
          &times;
        </button>
      </div>
      <form onSubmit={handleSubmit} className="form-body" noValidate>
        <div className="form-grid">
          {FORM_FIELDS.map(({ name, label, type, required }) => (
            <div className="form-field" key={name}>
              <label htmlFor={name}>{label}{required && ' *'}</label>
              <input
                id={name}
                name={name}
                type={type}
                value={values[name]}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                aria-invalid={Boolean(errors[name] && touched[name])}
                aria-describedby={errors[name] && touched[name] ? `${name}-error` : undefined}
              />
              {errors[name] && touched[name] && (
                <span id={`${name}-error`} className="field-error" role="alert">
                  {errors[name]}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="form-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
            {submitting ? 'Saving...' : isEditing ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UserForm;
