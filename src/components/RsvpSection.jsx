import './RsvpSection.css';

export default function RsvpSection({ onOpenRsvp }) {
  return (
    <div className="rsvp-trigger-wrap" data-landing-screenshot-id="invite-rsvp">
      <button type="button" className="rsvp-trigger-btn" onClick={onOpenRsvp}>
        <span className="rsvp-trigger-label">
          <span dir="auto">CONFIRM ATTENDANCE</span>
        </span>
      </button>
    </div>
  );
}
