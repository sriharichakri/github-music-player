import { House, Library, ListMusic, Search, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

type SidebarProps = { isOpen: boolean; onClose: () => void }

const primaryLinks = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/library', label: 'Your Library', icon: Library },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <button className={`sidebar-scrim ${isOpen ? 'is-visible' : ''}`} aria-label="Close menu" onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="brand-row">
          <span className="brand-mark">♪</span><span>GitHub Music</span>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><X size={20} /></button>
        </div>
        <nav aria-label="Main navigation">
          {primaryLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className="nav-link" onClick={onClose}>
              <Icon size={23} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <NavLink to="/playlists" className="nav-link" onClick={onClose}><ListMusic size={23} /><span>Playlists</span></NavLink>
        <p className="sidebar-caption">Your playlists will appear here in a later phase.</p>
      </aside>
    </>
  )
}

