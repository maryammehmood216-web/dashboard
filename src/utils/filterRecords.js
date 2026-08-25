/**
 * Normalizes a string by trimming and lowercasing for fuzzy comparison.
 */
function normalize(str) {
  return (str || '').toString().trim().toLowerCase();
}

/**
 * Pure, deterministic utility to search, filter, and sort records.
 * @param {Array} records - Array of raw user objects
 * @param {Object} criteria - Active filter state { query, city, company, sort }
 * @returns {Array} Filtered and sorted record array
 */
export function filterRecords(records = [], criteria = {}) {
  if (!Array.isArray(records)) return [];

  const { query = '', city = '', company = '', sort = 'name-asc' } = criteria;
  const normalizedQuery = normalize(query);

  // 1. Filter by Search Query, City, and Company
  const filtered = records.filter((item) => {
    // City filter match
    if (city && item.address?.city !== city) {
      return false;
    }

    // Company filter match
    if (company && item.company?.name !== company) {
      return false;
    }

    // Keyword search match across multiple fields
    if (normalizedQuery) {
      const matchName = normalize(item.name).includes(normalizedQuery);
      const matchEmail = normalize(item.email).includes(normalizedQuery);
      const matchPhone = normalize(item.phone).includes(normalizedQuery);
      const matchCompany = normalize(item.company?.name).includes(normalizedQuery);
      const matchCity = normalize(item.address?.city).includes(normalizedQuery);

      if (!matchName && !matchEmail && !matchPhone && !matchCompany && !matchCity) {
        return false;
      }
    }

    return true;
  });

  // 2. Sort results deterministically on a cloned array (non-mutating)
  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'name-asc':
        return (a.name || '').localeCompare(b.name || '');
      case 'name-desc':
        return (b.name || '').localeCompare(a.name || '');
      case 'email-asc':
        return (a.email || '').localeCompare(b.email || '');
      case 'email-desc':
        return (b.email || '').localeCompare(a.email || '');
      default:
        return 0;
    }
  });
}