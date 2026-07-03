import './UserRow.css';

const UserRow = ({ user, onEdit, onDelete }) => {
  return (
    <tr className="user-row">
      <td className="user-cell">{user.id}</td>
      <td className="user-cell">{user.firstName}</td>
      <td className="user-cell">{user.lastName}</td>
      <td className="user-cell">{user.email}</td>
      <td className="user-cell">{user.department}</td>
      <td className="user-cell user-cell--actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(user)}
          aria-label={`Edit ${user.firstName} ${user.lastName}`}
        >
          Edit
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(user)}
          aria-label={`Delete ${user.firstName} ${user.lastName}`}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default UserRow;
