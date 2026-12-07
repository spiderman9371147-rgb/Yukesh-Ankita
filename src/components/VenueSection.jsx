import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import './VenueSection.css';

export default function VenueSection() {
  return (
    <section className="venue-outer">
      <div className="venue-list">
        {WEDDING_DATA.venues.map((venue) => (
          <section
            key={venue.id}
            className="venue-inner"
            data-landing-screenshot-id={venue.id === 'reception' ? 'invite-map' : undefined}
          >
            <div className="venue-header-block">
              <h3 className="jasmine-section-heading">
                <span dir="auto">{venue.heading}</span>
              </h3>
              <div className="venue-address">
                <span dir="auto">{venue.address}</span>
              </div>
            </div>

            <div className="venue-map-stack">
              <iframe
                title={`${venue.heading} Map`}
                className="venue-map-iframe"
                src={venue.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="venue-directions-link"
              >
                <svg
                  className="venue-directions-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                <span>Get directions</span>
              </a>
            </div>
          </section>
        ))}
      </div>

      <span aria-hidden="true" className="jasmine-goldline2 venue-goldline-divider">
        <img src={THEME_IMAGES.goldline2} alt="" aria-hidden="true" loading="lazy" />
      </span>
    </section>
  );
}
