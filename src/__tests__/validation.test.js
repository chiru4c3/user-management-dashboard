import { validateUser } from '../utils/validation';

describe('validateUser', () => {
  it('returns valid for correct data', () => {
    const result = validateUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      department: 'Engineering',
    });
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('requires firstName with minimum 2 characters', () => {
    const result = validateUser({ firstName: 'J', lastName: 'Doe', email: 'j@e.com', department: 'IT' });
    expect(result.isValid).toBe(false);
    expect(result.errors.firstName).toBeDefined();
  });

  it('requires lastName with minimum 2 characters', () => {
    const result = validateUser({ firstName: 'John', lastName: '', email: 'j@e.com', department: 'IT' });
    expect(result.isValid).toBe(false);
    expect(result.errors.lastName).toBeDefined();
  });

  it('requires valid email', () => {
    const result = validateUser({ firstName: 'John', lastName: 'Doe', email: 'invalid', department: 'IT' });
    expect(result.isValid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  it('requires department with minimum 2 characters', () => {
    const result = validateUser({ firstName: 'John', lastName: 'Doe', email: 'j@e.com', department: 'I' });
    expect(result.isValid).toBe(false);
    expect(result.errors.department).toBeDefined();
  });

  it('handles missing fields', () => {
    const result = validateUser({});
    expect(result.isValid).toBe(false);
    expect(Object.keys(result.errors)).toHaveLength(4);
  });
});
