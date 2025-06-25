'use client';
import { useState, useMemo } from 'react';
import TradeForm from '../components/TradeForm';
import TradeTable from '../components/TradeTable';
import StatsPanel from '../components/StatsPanel';
import { mockTrades } from '../utils/mockData';
import { calculateStats, type Trade } from '../utils/calculateStats';
import Filters, { FilterValues } from '@/components/Filters';


export default function Page() {
  const [trades, setTrades] = useState(mockTrades);
  const [filters, setFilters] = useState<FilterValues>({
    selectedTags: [],
    symbol: '',
    startDate: '',
    endDate: '',
  })

  const addTrade = (newTrade: Trade) => {
    setTrades(prev => [...prev, newTrade]);
  };

  // derive master lists from trades
  const tags = useMemo(
    () => Array.from(new Set(trades.flatMap((t) => t.tags || []))),
    [trades]
  )

  const symbols = useMemo(
    () => Array.from(new Set(trades.map((t) => t.symbol))),
    [trades]
  )

  // apply filters
  const filteredTrades = useMemo(() => {
    return trades
      .filter((t) =>
        filters.selectedTags.every((tag) => (t.tags || []).includes(tag))
      )
      .filter((t) => (filters.symbol ? t.symbol === filters.symbol : true))
      .filter((t) =>
        filters.startDate ? t.date >= filters.startDate : true
      )
      .filter((t) => (filters.endDate ? t.date <= filters.endDate : true))
  }, [trades, filters])

  // TEMP STATS - Placeholder until we add actual calculation logic
  const stats = calculateStats(trades); 

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">📈 Smart Trading Journal</h1>
      <TradeForm onAdd={addTrade} />
      <Filters tags={tags} symbols={symbols} onChange={setFilters} />
      <StatsPanel stats={stats} />
      <TradeTable trades={filteredTrades} />
    </main>
  );
}

