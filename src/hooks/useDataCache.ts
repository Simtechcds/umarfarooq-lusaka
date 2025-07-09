
import { useEffect, useState } from 'react';

interface CacheData {
  data: any;
  timestamp: number;
}

export const useDataCache = (key: string, fetchFn: () => Promise<any>) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Check if we have cached data
        const cachedItem = localStorage.getItem(key);
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

        if (cachedItem) {
          const cached: CacheData = JSON.parse(cachedItem);
          
          // If data is less than 24 hours old, use cached version
          if (now - cached.timestamp < oneDay) {
            setData(cached.data);
            setLoading(false);
            return;
          }
        }

        // Fetch fresh data
        const freshData = await fetchFn();
        
        // Cache the fresh data
        const cacheData: CacheData = {
          data: freshData,
          timestamp: now
        };
        localStorage.setItem(key, JSON.stringify(cacheData));
        
        setData(freshData);
        setLoading(false);
      } catch (error) {
        console.error(`Error loading data for ${key}:`, error);
        setLoading(false);
      }
    };

    loadData();
  }, [key, fetchFn]);

  return { data, loading };
};
