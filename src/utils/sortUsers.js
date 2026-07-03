export const sortUsers = (users, sortKey) => {
  if (!sortKey) return users;

  const [field, direction] = sortKey.split('-');

  return [...users].sort((a, b) => {
    let valA = a[field];
    let valB = b[field];

    if (field === 'id') {
      valA = Number(valA);
      valB = Number(valB);
    } else {
      valA = (valA || '').toLowerCase();
      valB = (valB || '').toLowerCase();
    }

    if (valA < valB) return direction === 'asc' ? -1 : 1;
    if (valA > valB) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};
