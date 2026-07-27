import { useCallback, useEffect, useState } from 'react';
import { brewApi } from '../api/brewApi';

/**
 * Central data hook: fetches brews with filter/sort and exposes CRUD helpers
 * that keep local state in sync (single source of truth on the page).
 */
export const useBrews = ({ brewMethod = 'All', sort = 'newest' } = {}) => {
  const [brews, setBrews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBrews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await brewApi.list({ brewMethod, sort });
      setBrews(data);
    } catch (err) {
      setError(err.message || 'Failed to load brews');
      setBrews([]);
    } finally {
      setLoading(false);
    }
  }, [brewMethod, sort]);

  useEffect(() => {
    fetchBrews();
  }, [fetchBrews]);

  const addBrew = (brew) => setBrews((prev) => [brew, ...prev]);
  const replaceBrew = (brew) =>
    setBrews((prev) => prev.map((b) => (b.id === brew.id ? brew : b)));
  const removeBrew = (id) =>
    setBrews((prev) => prev.filter((b) => b.id !== id));

  return {
    brews,
    loading,
    error,
    refetch: fetchBrews,
    addBrew,
    replaceBrew,
    removeBrew,
  };
};
