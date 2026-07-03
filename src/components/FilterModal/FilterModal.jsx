import { useState, useEffect } from 'react';
import Modal from '../Modal/Modal';
import './FilterModal.css';

const FILTER_FIELDS = [
  { name: 'firstName', label: 'First Name', placeholder: 'Filter by first name' },
  { name: 'lastName', label: 'Last Name', placeholder: 'Filter by last name' },
  { name: 'email', label: 'Email', placeholder: 'Filter by email' },
  { name: 'department', label: 'Department', placeholder: 'Filter by department' },
];

const EMPTY_FILTERS = { firstName: '', lastName: '', email: '', department: '' };

const FilterModal = ({ isOpen, onClose, onApply, currentFilters }) => {
  const [localFilters, setLocalFilters] = useState(currentFilters);

  useEffect(() => {
    if (isOpen) setLocalFilters(currentFilters);
  }, [isOpen, currentFilters]);

  const handleChange = (name) => (e) => {
    setLocalFilters((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleClear = () => {
    onApply(EMPTY_FILTERS);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabelledBy="filter-title">
      <div className="filter-modal-header">
        <h3 id="filter-title">Filter Users</h3>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close filter modal" type="button">
          &times;
        </button>
      </div>
      <div className="filter-modal-body">
        {FILTER_FIELDS.map(({ name, label, placeholder }) => (
          <div className="filter-group" key={name}>
            <label htmlFor={`filter-${name}`}>{label}</label>
            <input
              id={`filter-${name}`}
              type="text"
              value={localFilters[name] || ''}
              onChange={handleChange(name)}
              placeholder={placeholder}
            />
          </div>
        ))}
      </div>
      <div className="filter-modal-footer">
        <button className="btn btn-secondary" onClick={handleClear} type="button">Clear</button>
        <button className="btn btn-primary" onClick={handleApply} type="button">Apply</button>
      </div>
    </Modal>
  );
};

export default FilterModal;
