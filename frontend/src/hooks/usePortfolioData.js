import { useCallback, useEffect, useState } from 'react';
import { fetchAllPortfolioData } from '../services/api';

// Hook pengambil data portofolio lengkap dengan state loading, error, dan fungsi muat ulang
export function usePortfolioData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllPortfolioData();
      setData(result);
    } catch (err) {
      setError(
        err.message ||
          'Maaf, data portofolio belum dapat dimuat saat ini. Pastikan server backend sudah berjalan.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, refetch: loadData };
}
