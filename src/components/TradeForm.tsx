'use client';
import { useState } from 'react';
import type { Trade } from '../utils/calculateStats';

export default function TradeForm({ onAdd }: { onAdd: (trade: Trade) => void }) {
  const [form, setForm] = useState<Trade>({
    date: '',
    symbol: '',
    entry: 0,
    exit: 0,
    notes: '',
    tags: [],
  });

  const [tagsText, setTagsText] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'tags') {
      const tagsArray = value.split(',').map(tag => tag.trim()).filter(Boolean);
      setForm(prev => ({ ...prev, tags: tagsArray }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.symbol || !form.entry || !form.exit) return;

    const tagsArray = tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    
    const newTrade: Trade = {
      ...form,
      tags: tagsArray,
    };
    onAdd(newTrade);
    setForm({ date: '', symbol: '', entry: 0, exit: 0, notes: '', tags: [] });
    setTagsText('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 p-4 rounded shadow">
      <input 
        className="input border border-white" 
        name="date" type="date" 
        value={form.date} 
        onChange={handleChange} required />
      <input 
        className="input border border-white" 
        name="symbol" placeholder="Symbol" 
        value={form.symbol} 
        onChange={handleChange} required />
      <input 
        className="input border border-white" 
        name="entry" type="number" 
        placeholder="Entry Price" 
        value={form.entry} 
        onChange={handleChange} required />
      <input 
        className="input border border-white" 
        name="exit" type="number" 
        placeholder="Exit Price" 
        value={form.exit} 
        onChange={handleChange} required />
      <input 
        className="input border border-white" 
        name="tags" placeholder="Tags (comma-separated)" 
        value={tagsText}
        onChange={(e) => setTagsText(e.target.value)} />
      <textarea 
        className="input border border-white" 
        name="notes" placeholder="Notes" 
        value={form.notes} 
        onChange={handleChange} />
      <button 
        className="btn-primary mt-2 border border-white" 
        type="submit">Add Trade</button>
    </form>
  );
}
