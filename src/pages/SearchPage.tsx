import { Search } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

export function SearchPage() {
  return <div className="page"><div className="search-input"><Search size={21} /><input aria-label="Search music" placeholder="What do you want to play?" disabled /></div><EmptyState icon={Search} title="Search is almost ready" description="Track search will be enabled when Phase 2 connects your GitHub music library." /></div>
}

