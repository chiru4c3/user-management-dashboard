import { useState, useCallback, useMemo, useEffect } from 'react';
import useUsers from '../../hooks/useUsers';
import SearchBar from '../../components/SearchBar/SearchBar';
import SortDropdown from '../../components/SortDropdown/SortDropdown';
import UserTable from '../../components/UserTable/UserTable';
import UserForm from '../../components/UserForm/UserForm';
import FilterModal from '../../components/FilterModal/FilterModal';
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal/ConfirmDeleteModal';
import Pagination from '../../components/Pagination/Pagination';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Notification from '../../components/Notification/Notification';
import { searchUsers, filterUsers } from '../../utils/filterUsers';
import { sortUsers } from '../../utils/sortUsers';
import { paginateUsers, getTotalPages } from '../../utils/pagination';
import { DEFAULT_PAGE_SIZE, MESSAGES } from '../../constants';
import './Dashboard.css';

const EMPTY_FILTERS = { firstName: '', lastName: '', email: '', department: '' };

const Dashboard = () => {
  const {
    users, loading, operationLoading, error, notification,
    addUser, editUser, removeUser, refresh,
  } = useUsers();

  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  }, []);

  const handleSort = useCallback((key) => {
    setSortKey(key);
    setCurrentPage(1);
  }, []);

  const handleFilter = useCallback((newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handlePageSizeChange = useCallback((size) => {
    setPageSize(size);
    setCurrentPage(1);
  }, []);

  const handleEdit = useCallback((user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  }, []);

  const handleFormSubmit = useCallback(async (formData) => {
    if (editingUser) {
      await editUser(editingUser.id, formData);
    } else {
      await addUser(formData);
    }
  }, [editingUser, editUser, addUser]);

  const handleFormClose = useCallback(() => {
    setIsFormOpen(false);
    setEditingUser(null);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (deleteTarget) {
      await removeUser(deleteTarget.id);
      setDeleteTarget(null);
    }
  }, [deleteTarget, removeUser]);

  const handleDeleteCancel = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  const openFilterModal = useCallback(() => {
    setIsFilterOpen(true);
  }, []);

  const closeFilterModal = useCallback(() => {
    setIsFilterOpen(false);
  }, []);

  const openAddForm = useCallback(() => {
    setIsFormOpen(true);
  }, []);

  const processedUsers = useMemo(() => {
    let result = searchUsers(users, searchTerm);
    result = filterUsers(result, filters);
    return sortUsers(result, sortKey);
  }, [users, searchTerm, filters, sortKey]);

  const totalPages = useMemo(
    () => getTotalPages(processedUsers.length, pageSize),
    [processedUsers.length, pageSize]
  );

  // Reset to last valid page when data shrinks
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedUsers = useMemo(
    () => paginateUsers(processedUsers, currentPage, pageSize),
    [processedUsers, currentPage, pageSize]
  );

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters]
  );

  if (loading) return <Loader message={MESSAGES.LOADING} />;
  if (error) return <ErrorMessage message={error} onRetry={refresh} />;

  return (
    <main className="dashboard">
      <Notification notification={notification} />
      {operationLoading && (
        <div className="operation-loader">
          <Loader message="Processing..." />
        </div>
      )}

      <div className="dashboard-toolbar">
        <SearchBar onSearch={handleSearch} />
        <div className="toolbar-actions">
          <SortDropdown value={sortKey} onChange={handleSort} />
          <button
            className="btn btn-outline"
            onClick={openFilterModal}
            aria-label="Open filters"
            type="button"
          >
            Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </button>
          <button
            className="btn btn-primary"
            onClick={openAddForm}
            aria-label="Add new user"
            type="button"
          >
            + Add User
          </button>
        </div>
      </div>

      <div className="dashboard-summary" aria-live="polite">
        {processedUsers.length} user{processedUsers.length !== 1 ? 's' : ''} found
      </div>

      <UserTable users={paginatedUsers} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />

      <UserForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editingUser}
      />

      <FilterModal
        isOpen={isFilterOpen}
        onClose={closeFilterModal}
        onApply={handleFilter}
        currentFilters={filters}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        userName={deleteTarget ? `${deleteTarget.firstName} ${deleteTarget.lastName}` : ''}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </main>
  );
};

export default Dashboard;
