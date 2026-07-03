import { renderHook, act } from '@testing-library/react';
import useForm from '../hooks/useForm';

const mockValidate = (values) => {
  const errors = {};
  if (!values.name || values.name.length < 2) errors.name = 'Name required';
  if (!values.email) errors.email = 'Email required';
  return { isValid: Object.keys(errors).length === 0, errors };
};

const initialValues = { name: '', email: '' };

describe('useForm', () => {
  it('initializes with provided values', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    expect(result.current.values).toEqual({ name: '', email: '' });
  });

  it('starts with isValid false for empty required fields', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    expect(result.current.isValid).toBe(false);
  });

  it('updates values on handleChange', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    act(() => {
      result.current.handleChange({ target: { name: 'name', value: 'John' } });
    });
    expect(result.current.values.name).toBe('John');
  });

  it('marks field as touched on handleBlur', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    act(() => {
      result.current.handleBlur({ target: { name: 'name' } });
    });
    expect(result.current.touched.name).toBe(true);
  });

  it('validateAll marks all fields touched and returns false if invalid', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    let isValid;
    act(() => {
      isValid = result.current.validateAll();
    });
    expect(isValid).toBe(false);
    expect(result.current.touched.name).toBe(true);
    expect(result.current.touched.email).toBe(true);
    expect(result.current.errors.name).toBe('Name required');
  });

  it('returns isValid true when all fields are valid', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    act(() => {
      result.current.handleChange({ target: { name: 'name', value: 'John' } });
      result.current.handleChange({ target: { name: 'email', value: 'test@email.com' } });
    });
    expect(result.current.isValid).toBe(true);
  });

  it('validateField sets error for a specific field', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    act(() => {
      result.current.validateField('name');
    });
    expect(result.current.errors.name).toBe('Name required');
  });

  it('reset clears values and state', () => {
    const { result } = renderHook(() => useForm(initialValues, mockValidate));
    act(() => {
      result.current.handleChange({ target: { name: 'name', value: 'Test' } });
      result.current.handleBlur({ target: { name: 'name' } });
      result.current.reset();
    });
    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.touched).toEqual({});
  });
});
