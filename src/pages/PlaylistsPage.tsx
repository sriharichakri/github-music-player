import { ListMusic } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

export function PlaylistsPage() { return <div className="page"><EmptyState icon={ListMusic} title="Make your first playlist" description="Playlist creation and persistence are planned for a later phase." action="Create playlist" /></div> }

