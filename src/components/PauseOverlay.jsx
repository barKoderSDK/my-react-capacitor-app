import touchIcon from '../assets/icons/touch_icon.svg';

export default function PauseOverlay({ onResume, isSheetExpanded = false, frozenImage }) {
  return (
    <button
      className={`pause-overlay ${isSheetExpanded ? 'pause-overlay-expanded' : ''}`}
      onClick={onResume}
      aria-label="Resume scanning"
    >
      {frozenImage && <img className="pause-preview-image" src={frozenImage} alt="Last scanned frame" />}
      <span className="pause-message">
        <img src={touchIcon} alt="Touch" />
        <span>Tap anywhere to continue</span>
      </span>
    </button>
  );
}
