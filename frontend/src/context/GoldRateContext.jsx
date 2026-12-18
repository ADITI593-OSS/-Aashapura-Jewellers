import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const GoldRateContext = createContext();

export const GoldRateProvider = ({ children }) => {
  const [rates, setRates] = useState({
    '24K': 15420,
    '22K': 14135,
    '18K': 11565,
    '14K': 8995,
  });
  const [rateList, setRateList] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRates = async () => {
    try {
      const res = await api.get('/gold-rates/current/');
      if (res.data && res.data.length > 0) {
        setRateList(res.data);
        const dict = {};
        res.data.forEach((r) => {
          dict[r.purity] = parseFloat(r.rate_per_gram);
        });
        setRates((prev) => ({ ...prev, ...dict }));
      }
    } catch (err) {
      console.warn('Error fetching live gold rates:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async (purity = '24K') => {
    try {
      const res = await api.get(`/gold-rates/history/?purity=${purity}`);
      setHistory(res.data || []);
      return res.data;
    } catch (err) {
      console.warn('Error fetching gold rate history:', err.message);
      return [];
    }
  };

  useEffect(() => {
    fetchRates();
    fetchHistory('24K');
    const interval = setInterval(fetchRates, 60000); // 1 minute auto refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <GoldRateContext.Provider
      value={{
        rates,
        rateList,
        history,
        loading,
        fetchRates,
        fetchHistory,
      }}
    >
      {children}
    </GoldRateContext.Provider>
  );
};

export const useGoldRate = () => useContext(GoldRateContext);
