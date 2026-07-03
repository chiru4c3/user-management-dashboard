import './Loader.css';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader-spinner" aria-hidden="true" />
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
