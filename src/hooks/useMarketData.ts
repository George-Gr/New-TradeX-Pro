import { useEffect, useState, useCallback } from 'react';
import { useMarketDataStore } from '../store/marketDataStore';
import { PriceData, OHLCV, TimeFrame } from '../types/market';

interface UseMarketDataProps {
  symbol?: string;
  timeframe?: TimeFrame;
  autoSubscribe?: boolean;
}

interface UseMarketDataResult {
  symbol: string | null;
  price: PriceData | undefined;
  chartData: OHLCV[] | undefined;
  setSymbol: (symbol: string) => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
}

export function useMarketData({
  symbol,
  timeframe = '1h',
  autoSubscribe = true,
}: UseMarketDataProps = {}): UseMarketDataResult {
  const {
    prices,
    chartData,
    watchlist,
    subscribeToSymbol,
    addToWatchlist: addToWatchlistStore,
    removeFromWatchlist: removeFromWatchlistStore,
  } = useMarketDataStore();

  const [currentSymbol, setCurrentSymbol] = useState<string | null>(symbol || null);

  // Get latest price data
  const price = currentSymbol ? prices.get(currentSymbol) : undefined;

  // Get chart data for current symbol and timeframe
  const currentChartData = currentSymbol
    ? chartData.get(`${currentSymbol}_${timeframe}`)
    : undefined;

  // Subscribe to symbol updates when component mounts or symbol changes
  useEffect(() => {
    if (currentSymbol && autoSubscribe) {
      subscribeToSymbol(currentSymbol);
    }
  }, [currentSymbol, autoSubscribe, subscribeToSymbol]);

  // Watchlist management
  const handleAddToWatchlist = useCallback(
    (sym: string) => {
      addToWatchlistStore(sym);
    },
    [addToWatchlistStore]
  );

  const handleRemoveFromWatchlist = useCallback(
    (sym: string) => {
      removeFromWatchlistStore(sym);
    },
    [removeFromWatchlistStore]
  );

  const isInWatchlist = useCallback((sym: string) => watchlist.includes(sym), [watchlist]);

  return {
    symbol: currentSymbol,
    price,
    chartData: currentChartData,
    setSymbol: setCurrentSymbol,
    addToWatchlist: handleAddToWatchlist,
    removeFromWatchlist: handleRemoveFromWatchlist,
    isInWatchlist,
  };
}
