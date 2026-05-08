import { useEffect, useState } from 'react';

export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let canceled = false;

    async function loadData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetcher();
        if (!canceled) {
          setData(response?.data ?? response);
        }
      } catch (err) {
        if (!canceled) {
          setError(err?.response?.data?.status_message || err.message || 'Unable to load data');
        }
      } finally {
        if (!canceled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      canceled = true;
    };
  }, deps);

  return { data, loading, error };
}
