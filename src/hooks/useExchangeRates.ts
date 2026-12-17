import { useCallback, useEffect, useState } from 'react';
import { FALLBACK_RATES_MAP } from '../data/content';
import type { ExchangeRateApiResponse } from '../types';

const API_URL = 'https://open.er-api.com/v6/latest/USD';

export interface UseExchangeRatesResult {
  rates: Record<string, number>;
  isLoading: boolean;
  isRefreshing: boolean;
  isFallback: boolean;
  errorMessage: string | null;
  lastUpdatedFormatted: string;
  refresh: () => Promise<void>;
}

function formatArabicTimestamp(date: Date): string {
  try {
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function useExchangeRates(): UseExchangeRatesResult {
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES_MAP);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastUpdatedDate, setLastUpdatedDate] = useState<Date>(new Date());

  const fetchRates = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch(API_URL, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: ExchangeRateApiResponse = await response.json();

      if (data.result !== 'success' || !data.rates || typeof data.rates.EUR !== 'number') {
        throw new Error('Invalid exchange rate payload');
      }

      setRates({ ...FALLBACK_RATES_MAP, ...data.rates, USD: 1 });
      setLastUpdatedDate(
        data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000) : new Date()
      );
      setIsFallback(false);
      setErrorMessage(null);
    } catch {
      setIsFallback(true);
      setErrorMessage(
        'تعذّر الاتصال بمصدر الأسعار المباشر حالياً. يتم عرض أسعار مرجعية تقديرية ويمكنك إعادة المحاولة في أي وقت.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchRates(false);
  }, [fetchRates]);

  const refresh = useCallback(async () => {
    await fetchRates(true);
  }, [fetchRates]);

  return {
    rates,
    isLoading,
    isRefreshing,
    isFallback,
    errorMessage,
    lastUpdatedFormatted: formatArabicTimestamp(lastUpdatedDate),
    refresh,
  };
}
