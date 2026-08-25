import { useState } from 'react';

/**
 * Generic form validation hook supporting dirty states, touched tracking, and controlled submission.
 * @param {Object} initialValues - Default field values
 * @param {Function} validateFn - Validation callback: (values) => errors
 * @param {Function} onSubmit - Action executed when submission passes validation
 */
export function useFormValidation(initialValues, validateFn, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    // Validate on change if field has already been touched
    if (touched[name]) {
      const validationErrors = validateFn(nextValues);
      setErrors(validationErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const nextTouched = { ...touched, [name]: true };
    setTouched(nextTouched);

    const validationErrors = validateFn(values);
    setErrors(validationErrors);
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();

    // Mark all keys as touched on submission
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateFn(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setTouched({});
    setErrors({});
    onSubmit(initialValues);
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}