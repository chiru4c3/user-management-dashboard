import Modal from '../Modal/Modal';
import './ConfirmDeleteModal.css';

const ConfirmDeleteModal = ({ isOpen, userName, onConfirm, onCancel }) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} ariaLabelledBy="delete-title">
      <div className="confirm-modal-body">
        <div className="confirm-icon" aria-hidden="true">&#9888;</div>
        <h3 id="delete-title" className="confirm-title">Delete User</h3>
        <p className="confirm-message">
          Are you sure you want to delete <strong>{userName}</strong>? This action cannot be undone.
        </p>
        <div className="confirm-actions">
          <button className="btn btn-secondary" onClick={onCancel} type="button">Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} type="button">Delete</button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
