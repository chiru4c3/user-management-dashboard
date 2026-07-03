import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchUsers, createUser, updateUser, deleteUser } from '../services/api';
import { MESSAGES } from '../constants';

// JSONPlaceholder doesn't persist changes, so we update local state manually.
const transformUser = (apiUser) => {
  const nameParts = (apiUser.name || '').split(' ');
  return {
    id: apiUser.id,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: apiUser.email || '',
    department: apiUser.company?.name || '',
  };
};

// Duplicate users to demonstrate pagination with multiple pages
const multiplyUsers = (users) => {
  const multiplied = [];
  for (let i = 0; i < 5; i++) {
    users.forEach((user) => {
      multiplied.push({
        ...user,
        id: user.id + i * users.length,
      });
    });
  }
  return multiplied;
};

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [operationLoading, setOperationLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  const notificationTimer = useRef(null);

  const showNotification = useCallback((message, type = 'success') => {
    if (notificationTimer.current) clearTimeout(notificationTimer.current);
    setNotification({ message, type });
    notificationTimer.current = setTimeout(() => setNotification(null), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (notificationTimer.current) clearTimeout(notificationTimer.current);
    };
  }, []);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      const transformed = data.map(transformUser);
      setUsers(multiplyUsers(transformed));
    } catch (err) {
      setError(err.message || MESSAGES.ERROR_FETCH);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const addUser = useCallback(async (userData) => {
    setOperationLoading(true);
    try {
      await createUser({
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        company: { name: userData.department },
      });
      const newUser = { ...userData, id: Date.now() };
      setUsers((prev) => [newUser, ...prev]);
      showNotification(MESSAGES.SUCCESS_CREATE);
      return { success: true };
    } catch (err) {
      showNotification(err.message || MESSAGES.ERROR_CREATE, 'error');
      return { success: false, error: err.message };
    } finally {
      setOperationLoading(false);
    }
  }, [showNotification]);

  const editUser = useCallback(async (id, userData) => {
    setOperationLoading(true);
    try {
      await updateUser(id, {
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        company: { name: userData.department },
      });
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, ...userData } : user))
      );
      showNotification(MESSAGES.SUCCESS_UPDATE);
      return { success: true };
    } catch (err) {
      showNotification(err.message || MESSAGES.ERROR_UPDATE, 'error');
      return { success: false, error: err.message };
    } finally {
      setOperationLoading(false);
    }
  }, [showNotification]);

  const removeUser = useCallback(async (id) => {
    setOperationLoading(true);
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      showNotification(MESSAGES.SUCCESS_DELETE);
      return { success: true };
    } catch (err) {
      showNotification(err.message || MESSAGES.ERROR_DELETE, 'error');
      return { success: false, error: err.message };
    } finally {
      setOperationLoading(false);
    }
  }, [showNotification]);

  return {
    users,
    loading,
    operationLoading,
    error,
    notification,
    addUser,
    editUser,
    removeUser,
    refresh: loadUsers,
  };
};

export default useUsers;
