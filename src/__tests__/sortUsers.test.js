import { sortUsers } from '../utils/sortUsers';

const mockUsers = [
  { id: 2, firstName: 'Bob', lastName: 'Smith', email: 'bob@test.com', department: 'Marketing' },
  { id: 1, firstName: 'Alice', lastName: 'Doe', email: 'alice@test.com', department: 'Engineering' },
  { id: 3, firstName: 'Charlie', lastName: 'Brown', email: 'charlie@test.com', department: 'HR' },
];

describe('sortUsers', () => {
  it('returns unsorted when no sort key', () => {
    const result = sortUsers(mockUsers, '');
    expect(result[0].id).toBe(2);
  });

  it('sorts by id ascending', () => {
    const result = sortUsers(mockUsers, 'id-asc');
    expect(result[0].id).toBe(1);
    expect(result[2].id).toBe(3);
  });

  it('sorts by id descending', () => {
    const result = sortUsers(mockUsers, 'id-desc');
    expect(result[0].id).toBe(3);
    expect(result[2].id).toBe(1);
  });

  it('sorts by firstName ascending', () => {
    const result = sortUsers(mockUsers, 'firstName-asc');
    expect(result[0].firstName).toBe('Alice');
    expect(result[2].firstName).toBe('Charlie');
  });

  it('sorts by firstName descending', () => {
    const result = sortUsers(mockUsers, 'firstName-desc');
    expect(result[0].firstName).toBe('Charlie');
    expect(result[2].firstName).toBe('Alice');
  });

  it('sorts by department ascending', () => {
    const result = sortUsers(mockUsers, 'department-asc');
    expect(result[0].department).toBe('Engineering');
  });

  it('does not mutate original array', () => {
    const original = [...mockUsers];
    sortUsers(mockUsers, 'id-asc');
    expect(mockUsers).toEqual(original);
  });
});
