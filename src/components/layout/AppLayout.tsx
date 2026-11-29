import { Bell, ChevronLeft, ChevronRight, Menu } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { PlayerBar } from '../player/PlayerBar'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
            <Menu size={21} />
          </button>
          <div className="history-controls" aria-label="Page history">
            <button className="icon-button" aria-label="Go back" disabled><ChevronLeft size={21} /></button>
            <button className="icon-button" aria-label="Go forward" disabled><ChevronRight size={21} /></button>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
            <div className="avatar" title="Your profile">S</div>
          </div>
        </header>
        <Outlet />
      </main>
      <PlayerBar />
    </div>
  )
}

