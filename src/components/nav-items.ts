import { CirclePlus, CircleCheck, Clapperboard, Heart, List, Sparkles } from 'lucide-react'

export const NAV = [
  { href: '/tonight', label: 'Tonight', short: 'Tonight', icon: Clapperboard },
  { href: '/watchlist', label: 'Watch List', short: 'List', icon: List },
  { href: '/match-night', label: 'Match Night', short: 'Match', icon: Heart },
  { href: '/watched', label: 'Watched', short: 'Watched', icon: CircleCheck },
  { href: '/add', label: 'Add Movie', short: 'Add', icon: CirclePlus },
  { href: '/recommendations', label: 'Recommendations', short: 'Recs', icon: Sparkles },
] as const
