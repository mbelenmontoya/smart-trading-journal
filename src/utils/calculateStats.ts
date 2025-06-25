export type Trade = {
    entry: number;
    exit: number;
    date: string; // ISO string like "2024-07-20"
    symbol: string;
    notes?: string;
    tags?: string[];
  };
  
  export type Stats = {
    winRate: number;
    avgRR: number;
    avgHold: string; // e.g. "3d"
  };
  
  export function calculateStats(trades: Trade[]): Stats {
    if (trades.length === 0) return { winRate: 0, avgRR: 0, avgHold: '0d' };
  
    let wins = 0;
    let totalRR = 0;
    let totalHoldDays = 0;
  
    for (const trade of trades) {
      const rr = (trade.exit - trade.entry) / Math.abs(trade.entry || 1);
      totalRR += rr;
      if (rr > 0) wins++;
  
      // Calculate holding time as days between date and now (for now)
      if (trade.date) {
        const entryDate = new Date(trade.date);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - entryDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        totalHoldDays += diffDays;
      }
    }
  
    const winRate = Math.round((wins / trades.length) * 100);
    const avgRR = totalRR / trades.length;
    const avgHold = `${Math.round(totalHoldDays / trades.length)}d`;
  
    return { winRate, avgRR, avgHold };
  }
  