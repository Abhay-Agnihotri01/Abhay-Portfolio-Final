import { useState, useEffect } from 'react';
import defaultPortfolioData from '@src/data/defaultPortfolioData';

const LOCAL_STORAGE_KEY = 'abhay_portfolio_data';

// In-memory cache for fast client transitions
let cachedData = null;

function getInitialPortfolioData() {
  if (typeof window !== 'undefined') {
    if (cachedData) return cachedData;
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        cachedData = JSON.parse(stored);
        return cachedData;
      }
    } catch (e) {
      // ignore
    }
  }
  return defaultPortfolioData;
}

function usePortfolioData() {
  const [data, setData] = useState(getInitialPortfolioData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync with API on mount
  useEffect(() => {
    let isMounted = true;

    const fetchLatest = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/content');
        if (res.ok) {
          const freshData = await res.json();
          if (isMounted && freshData && typeof freshData === 'object') {
            cachedData = freshData;
            setData(freshData);
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(freshData));
            } catch (err) {
              // ignore storage quota error
            }
          }
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchLatest();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    data: data || defaultPortfolioData,
    loading,
    error,
  };
}

export default usePortfolioData;
