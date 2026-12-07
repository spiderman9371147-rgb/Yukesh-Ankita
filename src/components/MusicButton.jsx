import './MusicButton.css';

export default function MusicButton({ isPlaying, onToggle }) {
  return (
    <div className="music-floating-wrap">
      {!isPlaying && <div className="music-ping-ring" />}
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        className="music-btn"
      >
        <div className={`music-disc ${isPlaying ? 'music-disc--playing' : ''}`}>
          <div className="music-disc-ring" />
          <div className="music-disc-sheen" />
        </div>

        <div className="music-icon-wrap">
          {isPlaying ? (
            <div className="music-bars">
              <div className="music-bar music-bar-1" />
              <div className="music-bar music-bar-2" />
              <div className="music-bar music-bar-3" />
              <div className="music-bar music-bar-4" />
            </div>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="music-note-svg"
            >
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          )}
        </div>
      </button>
    </div>
  );
}
