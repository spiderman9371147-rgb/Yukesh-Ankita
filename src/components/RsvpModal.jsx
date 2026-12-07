import { useEffect, useState } from 'react';
import './RsvpModal.css';

export default function RsvpModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setAttending('');
    setGuestCount(1);
    setMessage('');
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!attending) return;
    setSubmitted(true);
  };

  return (
    <div
      className="rsvp-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Confirm your attendance"
      onClick={handleClose}
    >
      <div className="rsvp-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="rsvp-modal-close"
          aria-label="Close"
          onClick={handleClose}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="rsvp-success-box">
            <div className="rsvp-success-icon-wrap">
              <svg
                className="rsvp-success-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="rsvp-success-title">Thank you!</h3>
            <div className="rsvp-success-text">
              <p>We have received your confirmation.</p>
              <p>
                {attending === 'no'
                  ? 'Thank you for letting us know. Wishing you joy and good health!'
                  : 'We look forward to seeing you on our special day!'}
              </p>
            </div>
            <button
              type="button"
              className="rsvp-success-close-btn"
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <h2 className="rsvp-modal-title">Confirm your attendance</h2>
            <p className="rsvp-modal-subtitle">
              Your presence would be an honor. Please RSVP so we can prepare the warmest
              welcome for you.
            </p>

            <form onSubmit={handleSubmit} className="rsvp-form">
              <div>
                <label className="rsvp-field-label" htmlFor="rsvp-name">
                  Your name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="rsvp-text-input"
                />
              </div>

              <div>
                <label className="rsvp-question-label">Will you attend?</label>
                <div className="rsvp-radio-list">
                  <label
                    className={`rsvp-radio-option ${
                      attending === 'yes' ? 'rsvp-radio-option--yes' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={attending === 'yes'}
                      onChange={(e) => setAttending(e.target.value)}
                      className="rsvp-sr-only"
                    />
                    <div
                      className={`rsvp-radio-circle ${
                        attending === 'yes' ? 'rsvp-radio-circle--yes' : ''
                      }`}
                    >
                      <svg
                        className="rsvp-radio-icon"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span
                      className={`rsvp-radio-text ${
                        attending === 'yes' ? 'rsvp-radio-text--yes' : ''
                      }`}
                    >
                      I will attend
                    </span>
                  </label>

                  <label
                    className={`rsvp-radio-option ${
                      attending === 'no' ? 'rsvp-radio-option--no' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={attending === 'no'}
                      onChange={(e) => setAttending(e.target.value)}
                      className="rsvp-sr-only"
                    />
                    <div
                      className={`rsvp-radio-circle ${
                        attending === 'no' ? 'rsvp-radio-circle--no' : ''
                      }`}
                    >
                      <svg
                        className="rsvp-radio-icon"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <span
                      className={`rsvp-radio-text ${
                        attending === 'no' ? 'rsvp-radio-text--no' : ''
                      }`}
                    >
                      Sorry, I can&apos;t make it
                    </span>
                  </label>
                </div>
              </div>

              {attending === 'yes' && (
                <div className="rsvp-expand-block">
                  <div className="rsvp-stepper-row">
                    <label className="rsvp-stepper-label">
                      Number of guests (including you)
                    </label>
                    <div className="rsvp-stepper-controls">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        className="rsvp-stepper-btn"
                        onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      >
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M20 12H4"
                          />
                        </svg>
                      </button>
                      <span className="rsvp-stepper-value">{guestCount}</span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        className="rsvp-stepper-btn"
                        onClick={() => setGuestCount((c) => c + 1)}
                      >
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {(attending === 'yes' || attending === 'no') && (
                <div className="rsvp-message-block">
                  <label className="rsvp-field-label" htmlFor="rsvp-message">
                    Message to the couple
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave a note (optional)"
                    className="rsvp-textarea"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={!attending}
                className="rsvp-submit-btn"
              >
                Confirm
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
