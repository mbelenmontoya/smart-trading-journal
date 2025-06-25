type Stats = {
    winRate: number;
    avgRR: number;
    avgHold: string;
  };
  
  export default function StatsPanel({ stats }: { stats: Stats }) {
    return (
      <div className="p-4 rounded shadow mt-4 flex gap-4 text-sm">
        <div><strong>Win Rate:</strong> {stats.winRate}%</div>
        <div><strong>Avg R/R:</strong> {stats.avgRR.toFixed(2)}</div>
        <div><strong>Avg Hold:</strong> {stats.avgHold}</div>
      </div>
    );
  }
  