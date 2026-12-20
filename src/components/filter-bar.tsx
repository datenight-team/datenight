'use client'
import { Search, Play } from 'lucide-react'

interface FilterButton {
  label: string
  value: string
}

interface ExtraPill {
  label: string
  active: boolean
  onToggle: () => void
}

interface FilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  buttons: FilterButton[]
  activeButton: string | null
  onButtonChange: (value: string | null) => void
  extraPills?: ExtraPill[]
}

export function FilterBar({
  search,
  onSearchChange,
  buttons,
  activeButton,
  onButtonChange,
  extraPills,
}: FilterBarProps) {
  return (
    <div className="mb-4 space-y-2">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" aria-hidden="true" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search titles…"
          aria-label="Search titles"
          className="w-full h-12 rounded-lg border-2 border-input bg-card pl-11 pr-3 text-base text-foreground placeholder:text-muted-foreground"
        />
      </div>
      <div className="flex -mx-5 gap-2 overflow-x-auto px-5 py-1 scrollbar-hide md:mx-0 md:px-0 sm:flex-wrap sm:overflow-visible">
        <button
          type="button"
          aria-pressed={activeButton === null}
          onClick={() => onButtonChange(null)}
          className={`flex-shrink-0 h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
            activeButton === null
              ? 'border-transparent bg-primary text-primary-foreground'
              : 'border-input bg-transparent text-foreground hover:bg-accent hover:text-foreground'
          }`}
        >
          All
        </button>
        {buttons.map((btn) => (
          <button
            type="button"
            key={btn.value}
            aria-pressed={activeButton === btn.value}
            onClick={() => onButtonChange(activeButton === btn.value ? null : btn.value)}
            className={`flex-shrink-0 h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
              activeButton === btn.value
                ? 'border-transparent bg-primary text-primary-foreground'
                : 'border-input bg-transparent text-foreground hover:bg-accent hover:text-foreground'
            }`}
          >
            {btn.label}
          </button>
        ))}
        {extraPills?.map((pill) => (
          <button
            type="button"
            key={pill.label}
            aria-pressed={pill.active}
            onClick={pill.onToggle}
            className={`flex-shrink-0 inline-flex items-center gap-1 h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors ${
              pill.active
                ? 'border-transparent bg-primary text-primary-foreground'
                : 'border-input bg-transparent text-foreground hover:bg-accent hover:text-foreground'
            }`}
          >
            <Play className="w-2.5 h-2.5" fill="currentColor" aria-hidden="true" />
            {pill.label}
          </button>
        ))}
      </div>
    </div>
  )
}
