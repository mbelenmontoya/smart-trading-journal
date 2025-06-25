import type { Trade } from './calculateStats';

export const mockTrades: Trade[] = [
    {
      date: '2024-07-20',
      symbol: 'AAPL',
      entry: 180,
      exit: 185,
      notes: 'Earnings play',
      tags: ['earnings', 'swing'],
    },
    {
      date: '2024-07-18',
      symbol: 'TSLA',
      entry: 720,
      exit: 710,
      notes: 'Too early entry',
      tags: ['loss', 'intraday'],
    },
  ];
  