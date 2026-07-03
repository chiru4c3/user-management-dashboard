import { paginateUsers, getTotalPages } from '../utils/pagination';

const items = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));

describe('paginateUsers', () => {
  it('returns correct slice for page 1', () => {
    const result = paginateUsers(items, 1, 10);
    expect(result).toHaveLength(10);
    expect(result[0].id).toBe(1);
    expect(result[9].id).toBe(10);
  });

  it('returns correct slice for page 2', () => {
    const result = paginateUsers(items, 2, 10);
    expect(result).toHaveLength(10);
    expect(result[0].id).toBe(11);
  });

  it('returns remaining items on last page', () => {
    const result = paginateUsers(items, 3, 10);
    expect(result).toHaveLength(5);
    expect(result[0].id).toBe(21);
  });

  it('handles page size of 25', () => {
    const result = paginateUsers(items, 1, 25);
    expect(result).toHaveLength(25);
  });

  it('returns empty for out of range page', () => {
    const result = paginateUsers(items, 10, 10);
    expect(result).toHaveLength(0);
  });
});

describe('getTotalPages', () => {
  it('calculates correctly', () => {
    expect(getTotalPages(25, 10)).toBe(3);
    expect(getTotalPages(20, 10)).toBe(2);
    expect(getTotalPages(0, 10)).toBe(1);
    expect(getTotalPages(100, 25)).toBe(4);
    expect(getTotalPages(100, 50)).toBe(2);
    expect(getTotalPages(100, 100)).toBe(1);
  });
});
