import { useState } from 'react';
import useDebounce from '../../hooks/useDebounce';
import { useEffect } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState('');
  const debouncedTerm = useDebounce(term, 300);

  useEffect(() => {
    onSearch(debouncedTerm);
  }, [debouncedTerm, onSearch]);

  return (
    <div className="search-bar">
      <label htmlFor="search-input" className="sr-only">Search users</label>
      <input
        id="search-input"
        type="text"
        className="search-input"
        placeholder="Search by name, email, or department..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        aria-label="Search users"
      />
      {term && (
        <button
          className="search-clear"
          onClick={() => setTerm('')}
          aria-label="Clear search"
          type="button"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchBar;
