export const ALLOWED_SORT_OPTIONS = [
  'name-asc',
  'name-desc',
  'email-asc',
  'email-desc',
];

/**
 * Validates search and filter form fields against constraints and available dynamic options.
 * @param {Object} values - Current form values
 * @param {Object} options - Valid option lists derived from the dataset
 * @param {string[]} options.cities - Array of available city strings
 * @param {string[]} options.companies - Array of available company strings
 * @returns {Object} Key-value pair of validation errors
 */
export function validateFilterForm(values, { cities = [], companies = [] } = {}) {
  const errors = {};

  // 1. Search Query Validation
  if (values.query && typeof values.query === 'string') {
    const trimmed = values.query.trim();
    if (trimmed.length > 100) {
      errors.query = 'Search must be 100 characters or fewer.';
    }
  }

  // 2. City Filter Validation
  if (values.city && values.city !== '') {
    if (!cities.includes(values.city)) {
      errors.city = 'Please select a valid city from the list.';
    }
  }

  // 3. Company Filter Validation
  if (values.company && values.company !== '') {
    if (!companies.includes(values.company)) {
      errors.company = 'Please select a valid company from the list.';
    }
  }

  // 4. Sort Option Validation
  if (values.sort && !ALLOWED_SORT_OPTIONS.includes(values.sort)) {
    errors.sort = 'Please select a supported sorting criteria.';
  }

  return errors;
}