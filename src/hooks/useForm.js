import { useState, useEffect, useCallback } from 'react';

const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const validateAll = useCallback(() => {
    const { isValid, errors: newErrors } = validate(values);
    setErrors(newErrors);
    setTouched(
      Object.keys(initialValues).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );
    return isValid;
  }, [values, validate, initialValues]);

  const validateField = useCallback((name) => {
    const { errors: newErrors } = validate(values);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] || '' }));
  }, [values, validate]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const isValid = validate(values).isValid;

  return {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    validateAll,
    validateField,
    reset,
  };
};

export default useForm;
