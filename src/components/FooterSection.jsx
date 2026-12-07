import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import './FooterSection.css';

export function FooterBottomBotanicals() {
  return (
    <div aria-hidden="true" className="footer-bottom-botanicals">
      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-5%', bottom: '-56px', width: '110.2%' }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 7s ease-in-out infinite',
            animationDelay: '0.2s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.ribbon3}
            alt=""
            aria-hidden="true"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '486 / 431' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{ left: '-9.3%', bottom: '42px', width: '27.7%' }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.5s ease-in-out infinite',
            animationDelay: '0.9s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower11}
            alt=""
            aria-hidden="true"
            className="jasmine-botanical-img"
            style={{ aspectRatio: '122 / 184' }}
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="jasmine-botanical"
        style={{
          left: '89.3%',
          bottom: '55.3px',
          width: '43.5%',
          transform: 'translate(-50%, 50%)',
        }}
      >
        <span
          className="jasmine-botanical-inner mg-float"
          style={{
            animation: 'mgFloat 6.8s ease-in-out infinite',
            animationDelay: '0.5s',
            willChange: 'transform',
          }}
        >
          <img
            src={THEME_IMAGES.flower10}
            alt=""
            aria-hidden="true"
            className="jasmine-botanical-img"
            style={{
              aspectRatio: '192 / 288',
              transform: 'rotate(22.33deg)',
            }}
          />
        </span>
      </span>
    </div>
  );
}

export default function FooterSection() {
  return (
    <div className="footer-section">
      <span className="footer-thankyou">
        <span dir="auto">{WEDDING_DATA.footer.thankYou}</span>
      </span>

      <div className="footer-instagram-wrap">
        <a
          href={WEDDING_DATA.footer.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-instagram-link"
          aria-label="Instagram @ay_chronicles_"
        >
          <svg
            className="footer-instagram-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span>{WEDDING_DATA.footer.instagramHandle}</span>
        </a>
      </div>
    </div>
  );
}
