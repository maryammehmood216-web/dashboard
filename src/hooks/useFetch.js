import { useState, useEffect, useCallback } from 'react';

/**
 * Custom data-fetching hook with AbortController lifecycle management.
 * @param {Function} fetchFn - An async service function that accepts an AbortSignal
 * @returns {{ data: any, loading: boolean, error: string | null, refetch: Function }}
 */
export function useFetch(fetchFn) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });
  const [triggerCount, setTriggerCount] = useState(0);

  const refetch = useCallback(() => {
    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));
    setTriggerCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchFn(controller.signal)
      .then((result) => {
        setState({
          data: result,
          loading: false,
          error: null,
        });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: err.message || 'An unexpected error occurred while fetching data.',
          }));
        }
      });

    return () => {
      controller.abort();
    };
  }, [fetchFn, triggerCount]);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refetch,
  };
}