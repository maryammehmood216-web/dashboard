import { useState, useMemo, useCallback } from 'react';
import DashboardLayout from './components/DashboardLayout';
import MetricCard from './components/MetricCard';
import SearchSection from './components/SearchSection';
import ResultsSection from './components/ResultsSection';
import ErrorBoundary from './components/ErrorBoundary';
import { useFetch } from './hooks/useFetch';
import { fetchUsers } from './services/api';
import { filterRecords } from './utils/filterRecords';

const INITIAL_FILTERS = {
  query: '',
  city: '',
  company: '',
  sort: 'name-asc',
};

export default function App() {
  const { data: rawUsers, loading, error, refetch } = useFetch(fetchUsers);
  const [activeFilters, setActiveFilters] = useState(INITIAL_FILTERS);

  // Extract unique sorted cities list
  const cities = useMemo(() => {
    if (!rawUsers) return [];
    return [...new Set(rawUsers.map((u) => u.address?.city).filter(Boolean))].sort();
  }, [rawUsers]);

  // Extract unique sorted companies list
  const companies = useMemo(() => {
    if (!rawUsers) return [];
    return [...new Set(rawUsers.map((u) => u.company?.name).filter(Boolean))].sort();
  }, [rawUsers]);

  // Memoize filtered and sorted records computation
  const displayedUsers = useMemo(() => {
    return filterRecords(rawUsers || [], activeFilters);
  }, [rawUsers, activeFilters]);

  // Derived metrics
  const totalCount = rawUsers ? rawUsers.length : 0;
  const filteredCount = displayedUsers.length;

  const handleApplyFilters = useCallback((filters) => {
    setActiveFilters(filters);
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveFilters(INITIAL_FILTERS);
  }, []);

  // Determine dynamic status state
  const statusLabel = loading ? 'Connecting...' : error ? 'Disconnected' : 'API Connected';
  const statusClass = loading ? 'loading' : error ? 'disconnected' : 'connected';

  return (
    <DashboardLayout>
      {/* Dark SaaS Hero Header */}
      <div className="dashboard-hero">
        <div>
          <h1 className="hero-greeting">Good morning, Muhammad Zain Awan</h1>
          <p className="hero-subtitle">
            Search, inspect, and analyze system records efficiently.
          </p>
        </div>
        <div className="hero-status-badge">
          <span className={`status-dot ${statusClass}`} aria-hidden="true" />
          <span>{statusLabel}</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="metrics-grid">
        <MetricCard
          title="Total Records"
          value={loading ? '...' : String(totalCount)}
          meta={error ? 'Sync failed' : 'Records loaded from API'}
          iconType="total"
        />
        <MetricCard
          title="Filtered Matches"
          value={loading ? '...' : String(filteredCount)}
          meta={error ? 'Unavailable' : `${filteredCount} of ${totalCount} records visible`}
          iconType="matches"
        />
        <MetricCard
          title="Active Filters"
          value={
            activeFilters.query || activeFilters.city || activeFilters.company
              ? 'Active'
              : 'None'
          }
          meta={`Sorting: ${activeFilters.sort.replace('-', ' ').toUpperCase()}`}
          iconType="filters"
        />
      </div>

      <div className="dashboard-sections">
        <SearchSection
          initialFilters={INITIAL_FILTERS}
          cities={cities}
          companies={companies}
          onApplyFilters={handleApplyFilters}
          disabled={loading || Boolean(error)}
        />
        <ErrorBoundary onReset={refetch}>
          <ResultsSection
            users={displayedUsers}
            totalCount={totalCount}
            loading={loading}
            error={error}
            onRetry={refetch}
            onResetFilters={handleResetFilters}
          />
        </ErrorBoundary>
      </div>
    </DashboardLayout>
  );
}