import { filterUsers, searchUsers } from '../utils/filterUsers';

const mockUsers = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', department: 'Engineering' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@test.com', department: 'Marketing' },
  { id: 3, firstName: 'Bob', lastName: 'Brown', email: 'bob@test.com', department: 'Engineering' },
];

describe('searchUsers', () => {
  it('returns all users when search term is empty', () => {
    expect(searchUsers(mockUsers, '')).toHaveLength(3);
  });

  it('searches by first name (case insensitive)', () => {
    expect(searchUsers(mockUsers, 'john')).toHaveLength(1);
    expect(searchUsers(mockUsers, 'JOHN')).toHaveLength(1);
  });

  it('searches by last name', () => {
    expect(searchUsers(mockUsers, 'smith')).toHaveLength(1);
  });

  it('searches by email', () => {
    expect(searchUsers(mockUsers, 'bob@test')).toHaveLength(1);
  });

  it('searches by department', () => {
    expect(searchUsers(mockUsers, 'engineering')).toHaveLength(2);
  });

  it('returns empty when no match', () => {
    expect(searchUsers(mockUsers, 'zzz')).toHaveLength(0);
  });
});

describe('filterUsers', () => {
  it('filters by firstName', () => {
    expect(filterUsers(mockUsers, { firstName: 'Jan' })).toHaveLength(1);
  });

  it('filters by department', () => {
    expect(filterUsers(mockUsers, { department: 'Marketing' })).toHaveLength(1);
  });

  it('combines multiple filters', () => {
    expect(filterUsers(mockUsers, { firstName: 'John', department: 'Engineering' })).toHaveLength(1);
  });

  it('returns all when filters are empty', () => {
    expect(filterUsers(mockUsers, {})).toHaveLength(3);
  });
});
