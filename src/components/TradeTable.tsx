import type { Trade } from '../utils/calculateStats';
  
  export default function TradeTable({ trades }: { trades: Trade[] }) {
    return (
      <table className="table-auto w-full border mt-4">
        <thead>
          <tr>
            <th className="px-2 py-1">Date</th>
            <th className="px-2 py-1">Symbol</th>
            <th className="px-2 py-1">Entry</th>
            <th className="px-2 py-1">Exit</th>
            <th className="px-2 py-1">Tags</th>
            <th className="px-2 py-1">Notes</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr key={i} className="text-sm">
              <td className="border px-2 py-1">{t.date}</td>
              <td className="border px-2 py-1">{t.symbol}</td>
              <td className="border px-2 py-1">{t.entry}</td>
              <td className="border px-2 py-1">{t.exit}</td>
              <td className="border px-2 py-1">{t.tags?.join(', ')}</td>
              <td className="px-2 py-1 whitespace-pre-wrap">{t.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  