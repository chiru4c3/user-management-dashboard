export const paginateUsers = (items, currentPage, pageSize) => {
  const startIndex = (currentPage - 1) * pageSize;
  return items.slice(startIndex, startIndex + pageSize);
};

export const getTotalPages = (totalItems, pageSize) => {
  return Math.max(1, Math.ceil(totalItems / pageSize));
};
