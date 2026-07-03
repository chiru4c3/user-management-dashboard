export const filterUsers = (users, filters = {}) => {
  return users.filter((user) => {
    const { firstName, lastName, email, department } = filters;

    if (firstName && !user.firstName.toLowerCase().includes(firstName.toLowerCase())) {
      return false;
    }
    if (lastName && !user.lastName.toLowerCase().includes(lastName.toLowerCase())) {
      return false;
    }
    if (email && !user.email.toLowerCase().includes(email.toLowerCase())) {
      return false;
    }
    if (department && !user.department.toLowerCase().includes(department.toLowerCase())) {
      return false;
    }
    return true;
  });
};

export const searchUsers = (users, searchTerm) => {
  if (!searchTerm) return users;

  const term = searchTerm.toLowerCase();
  return users.filter(
    (user) =>
      user.firstName.toLowerCase().includes(term) ||
      user.lastName.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.department.toLowerCase().includes(term)
  );
};
