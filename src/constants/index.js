export const APP_TITLE = 'User Management Dashboard';

export const EMPTY_USER = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

export const PAGE_SIZES = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 10;

export const SORT_OPTIONS = [
  { value: 'id-asc', label: 'ID (Ascending)' },
  { value: 'id-desc', label: 'ID (Descending)' },
  { value: 'firstName-asc', label: 'First Name (A-Z)' },
  { value: 'firstName-desc', label: 'First Name (Z-A)' },
  { value: 'lastName-asc', label: 'Last Name (A-Z)' },
  { value: 'lastName-desc', label: 'Last Name (Z-A)' },
  { value: 'email-asc', label: 'Email (A-Z)' },
  { value: 'email-desc', label: 'Email (Z-A)' },
  { value: 'department-asc', label: 'Department (A-Z)' },
  { value: 'department-desc', label: 'Department (Z-A)' },
];

export const MESSAGES = {
  LOADING: 'Loading users...',
  ERROR_FETCH: 'Failed to fetch users. Please try again.',
  ERROR_CREATE: 'Failed to create user. Please try again.',
  ERROR_UPDATE: 'Failed to update user. Please try again.',
  ERROR_DELETE: 'Failed to delete user. Please try again.',
  ERROR_NETWORK: 'Network error. Please check your connection.',
  ERROR_TIMEOUT: 'Request timed out. Please try again.',
  SUCCESS_CREATE: 'User created successfully!',
  SUCCESS_UPDATE: 'User updated successfully!',
  SUCCESS_DELETE: 'User deleted successfully!',
  NO_USERS: 'No users found.',
  CONFIRM_DELETE: 'Are you sure you want to delete this user? This action cannot be undone.',
};
