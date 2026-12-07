import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import { useAutoFitFontSize } from '../hooks/useAutoFitFontSize';
import './CeremonySection.css';

export default function CeremonySection() {
  const { firstRef, secondRef, fontSize } = useAutoFitFontSize(
    WEDDING_DATA.groomFullName,
    WEDDING_DATA.brideFullName,
    {
      baseSizeMobile: 40,
      baseSizeTablet: 45,
      minSize: 22,
    }
  );

  return (
    <section className="jasmine-card-panel">
      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-21.2%', top: '21.7%', width: '34.4%', zIndex: 1 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.2s ease-in-out infinite',
            animationDelay: '0.3s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.ribbon}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '126 / 330' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '82.7%', top: '55.8%', width: '34.7%', zIndex: 1 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 5.8s ease-in-out infinite',
            animationDelay: '0.8s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.ribbon2}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '127 / 191' }}
          />
        </span>
      </span>

      <div className="ceremony-inner">
        <h2 className="jasmine-section-heading">
          <span dir="auto">{WEDDING_DATA.ceremony.heading}</span>
        </h2>

        <div className="ceremony-parents-grid">
          <div className="ceremony-parent-col">
            <span className="ceremony-parent-prefix">
              <span dir="auto">{WEDDING_DATA.groomParents.prefix}</span>
            </span>
            <span className="ceremony-parent-name">
              <span dir="auto">{WEDDING_DATA.groomParents.father}</span>
            </span>
            <span className="ceremony-parent-name">
              <span dir="auto">{WEDDING_DATA.groomParents.mother}</span>
            </span>
            <div className="ceremony-parent-address">
              <span dir="auto">{WEDDING_DATA.groomParents.address}</span>
            </div>
          </div>

          <div className="ceremony-parents-divider" />

          <div className="ceremony-parent-col">
            <span className="ceremony-parent-prefix">
              <span dir="auto">{WEDDING_DATA.brideParents.prefix}</span>
            </span>
            <span className="ceremony-parent-name">
              <span dir="auto">{WEDDING_DATA.brideParents.father}</span>
            </span>
            <span className="ceremony-parent-name">
              <span dir="auto">{WEDDING_DATA.brideParents.mother}</span>
            </span>
            <div className="ceremony-parent-address">
              <span dir="auto">{WEDDING_DATA.brideParents.address}</span>
            </div>
          </div>
        </div>

        <div className="ceremony-announcement">
          <span dir="auto">{WEDDING_DATA.announcement}</span>
        </div>

        <div className="ceremony-couple-block">
          <h3
            ref={firstRef}
            className="ceremony-couple-name-wrap"
            style={{ fontSize: `${fontSize}px` }}
          >
            <span>{WEDDING_DATA.groomFullName}</span>
          </h3>
          <div className="ceremony-role-label">
            <span dir="auto">Groom</span>
          </div>
          <div className="ceremony-ampersand">&amp;</div>
          <h3
            ref={secondRef}
            className="ceremony-couple-name-wrap"
            style={{ fontSize: `${fontSize}px` }}
          >
            <span>{WEDDING_DATA.brideFullName}</span>
          </h3>
          <div className="ceremony-role-label">
            <span dir="auto">Bride</span>
          </div>
        </div>

        <div className="ceremony-details-block">
          <div>
            <span dir="auto" className="ceremony-venue-text">
              {WEDDING_DATA.ceremony.venueText}
            </span>
          </div>

          <div className="ceremony-time-row">
            <span>{WEDDING_DATA.ceremony.time}</span>
            <span>
              <span dir="auto">{WEDDING_DATA.ceremony.dayOfWeek}</span>
            </span>
          </div>

          <div className="ceremony-date-lockup">
            <span className="ceremony-date-day">{WEDDING_DATA.ceremony.day}</span>
            <div className="ceremony-date-divider" />
            <div className="ceremony-date-month-year">
              <span>
                <span dir="auto">{WEDDING_DATA.ceremony.month}</span>
              </span>
              <span>{WEDDING_DATA.ceremony.year}</span>
            </div>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-30.7%', top: '13.0%', width: '41.5%', zIndex: 20 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.2s ease-in-out infinite',
            animationDelay: '0.3s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.leaf5}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '152 / 293' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '82.7%', top: '39.8%', width: '27.6%', zIndex: 20 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 5.8s ease-in-out infinite',
            animationDelay: '0.8s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower3}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '101 / 303' }}
          />
        </span>
      </span>
    </section>
  );
}
