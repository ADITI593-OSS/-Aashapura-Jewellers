import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const CurrencyContext = createContext();

const DEFAULT_CURRENCY = {
  code: 'INR',
  name: 'Indian Rupee',
  symbol: '₹',
  rate_against_inr: 1.0,
};

export const CurrencyProvider = ({ children }) => {
  const [currencies, setCurrencies] = useState([
    DEFAULT_CURRENCY,
    { code: 'USD', name: 'US Dollar', symbol: '$', rate_against_inr: 0.0119 },
    { code: 'EUR', name: 'Euro', symbol: '€', rate_against_inr: 0.0109 },
    { code: 'GBP', name: 'British Pound', symbol: '£', rate_against_inr: 0.00935 },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rate_against_inr: 0.0437 },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate_against_inr: 0.0181 },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate_against_inr: 0.0163 },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate_against_inr: 1.82 },
  ]);

  const [currentCurrency, setCurrentCurrency] = useState(() => {
    const saved = localStorage.getItem('aashapura_currency');
    return saved ? JSON.parse(saved) : DEFAULT_CURRENCY;
  });

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const res = await api.get('/currency/rates/');
        if (res.data && res.data.length > 0) {
          setCurrencies(res.data);
          const current = res.data.find((c) => c.code === currentCurrency.code);
          if (current) {
            setCurrentCurrency(current);
            localStorage.setItem('aashapura_currency', JSON.stringify(current));
          }
        }
      } catch (err) {
        console.warn('Using default currency rates:', err.message);
      }
    };
    fetchCurrencies();
  }, []);

  const changeCurrency = (code) => {
    const found = currencies.find((c) => c.code === code);
    if (found) {
      setCurrentCurrency(found);
      localStorage.setItem('aashapura_currency', JSON.stringify(found));
    }
  };

  const convertPrice = (inrAmount) => {
    if (!inrAmount && inrAmount !== 0) return 0;
    const rate = parseFloat(currentCurrency.rate_against_inr) || 1.0;
    return inrAmount * rate;
  };

  const formatPrice = (inrAmount) => {
    if (inrAmount === null || inrAmount === undefined) return '—';
    const converted = convertPrice(Number(inrAmount));

    if (currentCurrency.code === 'INR') {
      return `₹${Number(converted).toLocaleString('en-IN', {
        maximumFractionDigits: 0,
      })}`;
    }

    if (currentCurrency.code === 'AED') {
      return `AED ${Number(converted).toLocaleString('en-AE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }

    return `${currentCurrency.symbol}${Number(converted).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currencies,
        currentCurrency,
        changeCurrency,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
