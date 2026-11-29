import { Clock3, Music2, Plus } from 'lucide-react'
import { musicRepository } from '../config/music'

export function HomePage() {
  return <div className="page home-page"><section className="hero"><p className="eyebrow">GitHub Music Player</p><h1>Good evening</h1><p className="hero-copy">Your personal player is ready. Connect tracks from <code>{musicRepository.owner}/{musicRepository.repository}</code> in Phase 2.</p><button className="primary-button"><Plus size={18} /> Create playlist</button></section><section className="content-section"><div className="section-heading"><h2>Recently played</h2><span>Coming soon</span></div><div className="card-grid"><PlaceholderCard icon={Clock3} label="Your listening history" /><PlaceholderCard icon={Music2} label="Music from GitHub" /></div></section></div>
}

function PlaceholderCard({ icon: Icon, label }: { icon: typeof Music2; label: string }) {
  return <article className="music-card"><div className="card-art"><Icon size={30} /></div><h3>{label}</h3><p>Available after your music library is connected.</p></article>
}

