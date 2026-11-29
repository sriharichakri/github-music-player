import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() { return <div className="page"><section className="empty-state"><Home size={50} strokeWidth={1.25} /><h1>Page not found</h1><p>This route does not exist in the music player.</p><Link className="primary-button" to="/">Back home</Link></section></div> }

