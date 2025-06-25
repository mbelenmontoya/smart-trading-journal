// components/Filters.tsx
'use client'
import { FC, useState, useEffect } from 'react'

export type FilterValues = {
  selectedTags: string[]
  symbol: string
  startDate: string
  endDate: string
}

interface FiltersProps {
  tags: string[]
  symbols: string[]
  onChange: (vals: FilterValues) => void
}

const Filters: FC<FiltersProps> = ({ tags, symbols, onChange }) => {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [symbol, setSymbol] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  useEffect(() => {
    onChange({ selectedTags, symbol, startDate, endDate })
  }, [selectedTags, symbol, startDate, endDate])

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )

  return (
    <div className="p-4 rounded-md mb-6">
      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((t) => {
          const active = selectedTags.includes(t)
          return (
            <button
              key={t}
              onClick={() => toggleTag(t)}
              className={`px-3 py-1 rounded-full border ${
                active
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300'
              }`}
            >
              {t}
            </button>
          )
        })}
      </div>

      {/* Symbol & Dates & Clear */}
      <div className="flex flex-wrap items-center gap-4">
        <select
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="">All Symbols</option>
          {symbols.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border rounded px-2 py-1"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border rounded px-2 py-1"
        />

        <button
          onClick={() => {
            setSelectedTags([])
            setSymbol('')
            setStartDate('')
            setEndDate('')
          }}
          className="ml-auto bg-white border border-gray-300 rounded px-3 py-1 hover:bg-gray-100"
        >
          Clear
        </button>
      </div>
    </div>
  )
}

export default Filters
