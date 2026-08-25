import React, { useEffect, useRef } from 'react';
import { useFormValidation } from '../hooks/useFormValidation';
import { useDebounce } from '../hooks/useDebounce';
import { validateFilterForm } from '../utils/validators';

function SearchSection({
  initialFilters,
  cities = [],
  companies = [],
  onApplyFilters,
  disabled = false,
}) {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useFormValidation(
    initialFilters,
    (formValues) => validateFilterForm(formValues, { cities, companies }),
    onApplyFilters
  );

  const debouncedQuery = useDebounce(values.query, 300);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const validationErrors = validateFilterForm(
      { ...values, query: debouncedQuery },
      { cities, companies }
    );

    if (Object.keys(validationErrors).length === 0) {
      onApplyFilters({
        ...values,
        query: debouncedQuery,
      });
    }
  }, [debouncedQuery, values.city, values.company, values.sort, onApplyFilters, cities, companies, values]);

  return (
    <section className="section-card" aria-labelledby="search-section-title">
      <div className="section-header">
        <h2 id="search-section-title" className="section-title">Search & Filters</h2>
        <p className="section-description">
          Find records across multiple fields and refine your results.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="filter-form">
        <div className="filter-grid">
          {/* Prominent Search Input */}
          <div className="form-group query-group">
            <label htmlFor="filter-query" className="form-label">Keyword Search</label>
            <div className="search-input-wrapper">
              <span className="input-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                id="filter-query"
                name="query"
                type="text"
                className={`search-input ${touched.query && errors.query ? 'input-error' : ''}`}
                placeholder="Search by name, email, city, company..."
                value={values.query}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={disabled}
                aria-invalid={Boolean(touched.query && errors.query)}
                aria-describedby={touched.query && errors.query ? 'query-error' : undefined}
              />
            </div>
            {touched.query && errors.query && (
              <span id="query-error" className="error-message" role="alert">
                {errors.query}
              </span>
            )}
          </div>

          {/* City Selector */}
          <div className="form-group">
            <label htmlFor="filter-city" className="form-label">City</label>
            <select
              id="filter-city"
              name="city"
              className={`form-select ${touched.city && errors.city ? 'input-error' : ''}`}
              value={values.city}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={disabled}
              aria-invalid={Boolean(touched.city && errors.city)}
              aria-describedby={touched.city && errors.city ? 'city-error' : undefined}
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {touched.city && errors.city && (
              <span id="city-error" className="error-message" role="alert">
                {errors.city}
              </span>
            )}
          </div>

          {/* Company Selector */}
          <div className="form-group">
            <label htmlFor="filter-company" className="form-label">Company</label>
            <select
              id="filter-company"
              name="company"
              className={`form-select ${touched.company && errors.company ? 'input-error' : ''}`}
              value={values.company}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={disabled}
              aria-invalid={Boolean(touched.company && errors.company)}
              aria-describedby={touched.company && errors.company ? 'company-error' : undefined}
            >
              <option value="">All Companies</option>
              {companies.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>
            {touched.company && errors.company && (
              <span id="company-error" className="error-message" role="alert">
                {errors.company}
              </span>
            )}
          </div>

          {/* Sort Selector */}
          <div className="form-group">
            <label htmlFor="filter-sort" className="form-label">Sort Order</label>
            <select
              id="filter-sort"
              name="sort"
              className={`form-select ${touched.sort && errors.sort ? 'input-error' : ''}`}
              value={values.sort}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={disabled}
              aria-invalid={Boolean(touched.sort && errors.sort)}
              aria-describedby={touched.sort && errors.sort ? 'sort-error' : undefined}
            >
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="email-asc">Email (A-Z)</option>
              <option value="email-desc">Email (Z-A)</option>
            </select>
            {touched.sort && errors.sort && (
              <span id="sort-error" className="error-message" role="alert">
                {errors.sort}
              </span>
            )}
          </div>
        </div>

        <div className="filter-actions">
          <button type="submit" className="btn-primary" disabled={disabled}>
            Apply Filters
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={resetForm}
            disabled={disabled}
          >
            Reset Filters
          </button>
        </div>
      </form>
    </section>
  );
}

export default React.memo(SearchSection);