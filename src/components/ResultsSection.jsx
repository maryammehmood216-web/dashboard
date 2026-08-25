import ResultCard from './ResultCard';

export default function ResultsSection({
  users,
  totalCount,
  loading,
  error,
  onRetry,
  onResetFilters,
}) {
  const currentCount = users ? users.length : 0;

  return (
    <section className="section-card" aria-labelledby="results-section-title">
      <div className="section-header">
        <div className="results-header-actions">
          <div>
            <h2 id="results-section-title" className="section-title">Search Results</h2>
            <p className="section-description">
              Live user directory and operational profiles from API.
            </p>
          </div>
          {!loading && !error && (
            <span className="results-count-badge">
              {currentCount} {currentCount === 1 ? 'record' : 'records'} found (out of {totalCount})
            </span>
          )}
        </div>
      </div>

      {loading && (
        <div className="results-grid" aria-label="Loading records...">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton-card">
              <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'center' }}>
                <div className="skeleton-line" style={{ width: '42px', height: '42px', borderRadius: '10px' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <div className="skeleton-line" style={{ width: '60%', height: '16px' }} />
                  <div className="skeleton-line" style={{ width: '40%', height: '12px' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '10px' }}>
                <div className="skeleton-line" style={{ width: '100%', height: '14px' }} />
                <div className="skeleton-line" style={{ width: '75%', height: '14px' }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="state-container" role="alert">
          <div className="state-icon-box" style={{ color: 'var(--error)', backgroundColor: 'var(--error-bg)', borderColor: 'var(--error-border)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h3 className="state-title">Unable to load data</h3>
          <p className="state-message">{error}</p>
          <button type="button" className="btn-secondary" style={{ marginTop: '0.5rem' }} onClick={onRetry}>
            Retry Request
          </button>
        </div>
      )}

      {!loading && !error && currentCount === 0 && (
        <div className="state-container">
          <div className="state-icon-box">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <h3 className="state-title">No records found</h3>
          <p className="state-message">
            Try adjusting your search query or clearing active filters to see more results.
          </p>
          {onResetFilters && (
            <button type="button" className="btn-secondary" style={{ marginTop: '0.5rem' }} onClick={onResetFilters}>
              Reset Filters
            </button>
          )}
        </div>
      )}

      {!loading && !error && currentCount > 0 && (
        <div className="results-grid">
          {users.map((user) => (
            <ResultCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}