import { ListMusic, Pause, Repeat2, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react'

export function PlayerBar() {
  return (
    <footer className="player-bar" aria-label="Playback controls">
      <div className="now-playing"><div className="artwork-placeholder">♪</div><div><strong>Nothing playing</strong><span>Choose music when the library arrives</span></div></div>
      <div className="player-controls"><div className="control-row"><button aria-label="Shuffle"><Shuffle size={17} /></button><button aria-label="Previous"><SkipBack size={19} /></button><button className="play-button" aria-label="Play"><Pause size={18} fill="currentColor" /></button><button aria-label="Next"><SkipForward size={19} /></button><button aria-label="Repeat"><Repeat2 size={17} /></button></div><div className="progress-row"><span>0:00</span><div className="progress-track"><i /></div><span>0:00</span></div></div>
      <div className="player-utilities"><ListMusic size={18} /><Volume2 size={19} /><div className="volume-track"><i /></div></div>
    </footer>
  )
}

