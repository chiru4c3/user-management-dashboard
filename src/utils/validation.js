const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUser = (userData) => {
  const errors = {};

  if (!userData.firstName || userData.firstName.trim().length < 2) {
    errors.firstName = 'First Name is required (minimum 2 characters)';
  }

  if (!userData.lastName || userData.lastName.trim().length < 2) {
    errors.lastName = 'Last Name is required (minimum 2 characters)';
  }

  if (!userData.email || !EMAIL_REGEX.test(userData.email.trim())) {
    errors.email = 'A valid email address is required';
  }

  if (!userData.department || userData.department.trim().length < 2) {
    errors.department = 'Department is required (minimum 2 characters)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
