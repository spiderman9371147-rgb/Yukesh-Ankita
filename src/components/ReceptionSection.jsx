import { useEffect, useState } from 'react';
import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import './ReceptionSection.css';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
// January 2027 starts on a Friday (4 leading empty slots in Mo-Su week)
const JANUARY_2027_CELLS = [
  null,
  null,
  null,
  null,
  ...Array.from({ length: 31 }, (_, i) => i + 1),
];

function computeCountdown(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) return 'Invalid date';
  const diff = targetMs - Date.now();
  if (diff <= 0) return 'Already happened';
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${days} days ${hours} hours ${minutes} min ${seconds} sec`;
}

export default function ReceptionSection() {
  const [countdownText, setCountdownText] = useState(() =>
    computeCountdown(WEDDING_DATA.reception.targetIso)
  );

  useEffect(() => {
    const update = () => {
      setCountdownText(computeCountdown(WEDDING_DATA.reception.targetIso));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="jasmine-card-panel">
      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{
          left: '-5.2%',
          top: '33.2%',
          width: '75.0%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
        }}
      >
        <span className="jasmine-botanical-inner">
          <img
            src={THEME_IMAGES.leaf}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{
              aspectRatio: '275.126 / 315.538',
              opacity: 0.8,
              transform: 'rotate(25.32deg)',
            }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{
          left: '14.5%',
          top: '27.8%',
          width: '35.5%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
        }}
      >
        <span className="jasmine-botanical-inner">
          <img
            src={THEME_IMAGES.leaf3}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{
              aspectRatio: '130.296 / 389.449',
              opacity: 0.2,
              transform: 'rotate(17.34deg)',
            }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-18.0%', top: '85.5%', width: '34.6%', zIndex: 1 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.1s ease-in-out infinite',
            animationDelay: '1.1s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.ribbon2}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{
              aspectRatio: '127 / 190',
              transform: 'scaleX(-1)',
            }}
          />
        </span>
      </span>

      <div className="reception-inner">
        <h2 className="jasmine-section-heading">
          <span dir="auto">{WEDDING_DATA.reception.heading}</span>
        </h2>

        <div className="reception-body" data-landing-screenshot-id="invite-reception">
          <div className="reception-secondary-box">
            <h3 className="reception-subtitle reception-subtitle--secondary">
              <span dir="auto">{WEDDING_DATA.reception.haldiSubtitle}</span>
            </h3>

            <div className="reception-time-row reception-time-row--secondary">
              <span>{WEDDING_DATA.reception.haldiTime}</span>
              <span>
                <span dir="auto">{WEDDING_DATA.reception.haldiDayOfWeek}</span>
              </span>
            </div>

            <div className="reception-date-lockup">
              <span className="reception-date-day reception-date-day--secondary">
                {WEDDING_DATA.reception.haldiDay}
              </span>
              <div className="reception-date-divider reception-date-divider--secondary" />
              <div className="reception-date-month-year reception-date-month-year--secondary">
                <span>
                  <span dir="auto">{WEDDING_DATA.reception.haldiMonth}</span>
                </span>
                <span>{WEDDING_DATA.reception.haldiYear}</span>
              </div>
            </div>
          </div>

          <div className="wedding-highlight-box">
            <h3 className="reception-subtitle reception-subtitle--wedding">
              <span dir="auto">{WEDDING_DATA.reception.weddingSubtitle}</span>
            </h3>

            <div className="reception-time-row reception-time-row--wedding">
              <span>{WEDDING_DATA.reception.weddingTime}</span>
              <span>
                <span dir="auto">{WEDDING_DATA.reception.weddingDayOfWeek}</span>
              </span>
            </div>

            <div className="reception-date-lockup">
              <span className="reception-date-day reception-date-day--wedding">
                {WEDDING_DATA.reception.weddingDay}
              </span>
              <div className="reception-date-divider reception-date-divider--wedding" />
              <div className="reception-date-month-year reception-date-month-year--wedding">
                <span>
                  <span dir="auto">{WEDDING_DATA.reception.weddingMonth}</span>
                </span>
                <span>{WEDDING_DATA.reception.weddingYear}</span>
              </div>
            </div>
          </div>

          <div className="reception-secondary-box">
            <h3 className="reception-subtitle reception-subtitle--secondary">
              <span dir="auto">{WEDDING_DATA.reception.subtitle}</span>
            </h3>

            <div className="reception-time-row reception-time-row--secondary">
              <span>{WEDDING_DATA.reception.time}</span>
              <span>
                <span dir="auto">{WEDDING_DATA.reception.dayOfWeek}</span>
              </span>
            </div>

            <div className="reception-date-lockup">
              <span className="reception-date-day reception-date-day--secondary">
                {WEDDING_DATA.reception.day}
              </span>
              <div className="reception-date-divider reception-date-divider--secondary" />
              <div className="reception-date-month-year reception-date-month-year--secondary">
                <span>
                  <span dir="auto">{WEDDING_DATA.reception.month}</span>
                </span>
                <span>{WEDDING_DATA.reception.year}</span>
              </div>
            </div>
          </div>

          <div className="reception-countdown-block">
            <h2 className="reception-countdown-heading">
              <span dir="auto">Countdown</span>
            </h2>
            <div className="reception-countdown-value">
              <p>{countdownText}</p>
            </div>
          </div>

          <div className="reception-calendar-card">
            <div className="reception-calendar-inner">
              <div className="reception-calendar-title">January 2027</div>
              <div className="reception-calendar-weekdays">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="reception-calendar-weekday">
                    {day}
                  </div>
                ))}
              </div>
              <div className="reception-calendar-days">
                {JANUARY_2027_CELLS.map((dayNum, idx) => (
                  <div key={idx} className="reception-calendar-cell">
                    {dayNum === 4 ? (
                      <div className="reception-calendar-heart-wrap reception-calendar-heart-wrap--wedding">
                        <img
                          src={THEME_IMAGES.calendarHeart}
                          alt=""
                          aria-hidden="true"
                          className="reception-calendar-heart-img reception-calendar-heart-img--wedding"
                        />
                        <span className="reception-calendar-heart-day reception-calendar-heart-day--wedding">
                          {dayNum}
                        </span>
                      </div>
                    ) : dayNum !== null ? (
                      <span className="reception-calendar-day-num">{dayNum}</span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            href={WEDDING_DATA.reception.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reception-add-calendar"
          >
            <span dir="auto">Add to Calendar</span>
          </a>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-35.0%', top: '16.5%', width: '38.7%', zIndex: 20 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.4s ease-in-out infinite',
            animationDelay: '0.2s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower4}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '142 / 254' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-15.0%', top: '81.6%', width: '36.0%', zIndex: 20 }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 5.9s ease-in-out infinite',
            animationDelay: '0.7s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower5}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '132 / 202' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{
          left: '101.9%',
          top: '59.1%',
          width: '36.5%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
        }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.1s ease-in-out infinite',
            animationDelay: '1.1s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower2}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="jasmine-botanical-img"
            style={{
              aspectRatio: '134 / 163',
              transform: 'rotate(-9.89deg)',
            }}
          />
        </span>
      </span>
    </section>
  );
}
