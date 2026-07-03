import { SORT_OPTIONS } from '../../constants';
import './SortDropdown.css';

const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="sort-wrapper">
      <label htmlFor="sort-select" className="sr-only">Sort users</label>
      <select
        id="sort-select"
        className="sort-dropdown"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort users"
      >
        <option value="">Sort by...</option>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
