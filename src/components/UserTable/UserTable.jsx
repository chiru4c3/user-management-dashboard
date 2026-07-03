import UserRow from '../UserRow/UserRow';
import { MESSAGES } from '../../constants';
import './UserTable.css';

const UserTable = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return <p className="no-users" role="status">{MESSAGES.NO_USERS}</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="user-table" role="table" aria-label="Users table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">First Name</th>
            <th scope="col">Last Name</th>
            <th scope="col">Email</th>
            <th scope="col">Department</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
