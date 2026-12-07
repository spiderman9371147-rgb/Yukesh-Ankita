import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import { useAutoFitFontSize } from '../hooks/useAutoFitFontSize';
import './HeaderSection.css';

export default function HeaderSection() {
  const { firstRef, secondRef, fontSize } = useAutoFitFontSize(
    WEDDING_DATA.groomShortName,
    WEDDING_DATA.brideShortName,
    {
      baseSizeMobile: 40,
      baseSizeTablet: 46,
      minSize: 22,
    }
  );

  return (
    <header className="header-section">
      <div className="header-frame-box">
        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{ left: '-20.7%', top: '66.9%', width: '54.9%', zIndex: 0 }}
        >
          <span className="jasmine-botanical-inner">
            <img
              src={THEME_IMAGES.leaf}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{ aspectRatio: '221.262 / 253.761', opacity: 0.8 }}
            />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{ left: '81.9%', top: '54.7%', width: '32.0%', zIndex: 0 }}
        >
          <span className="jasmine-botanical-inner">
            <img
              src={THEME_IMAGES.leaf2}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{ aspectRatio: '129 / 193' }}
            />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{ left: '94.8%', top: '22.3%', width: '14.6%', zIndex: 0 }}
        >
          <span className="jasmine-botanical-inner">
            <img
              src={THEME_IMAGES.leaf3}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{ aspectRatio: '59 / 176' }}
            />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{
            left: '89.5%',
            top: '6.0%',
            width: '29.0%',
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
          }}
        >
          <span className="jasmine-botanical-inner">
            <img
              src={THEME_IMAGES.leaf4}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{
                aspectRatio: '116.676 / 142.707',
                transform: 'rotate(9.95deg)',
              }}
            />
          </span>
        </span>

        <img
          src={THEME_IMAGES.frame}
          alt=""
          aria-hidden="true"
          className="header-arch-img"
        />

        <div className="header-arch-inner">
          <span aria-hidden="true" className="header-goldheart">
            <img src={THEME_IMAGES.goldheart} alt="" aria-hidden="true" />
          </span>

          <p className="header-eyebrow">{WEDDING_DATA.eventHeading}</p>

          <span aria-hidden="true" className="header-goldline">
            <img src={THEME_IMAGES.goldline} alt="" aria-hidden="true" />
          </span>

          <div ref={firstRef} className="header-name-row">
            <span className="header-name-text" style={{ fontSize: `${fontSize}px` }}>
              {WEDDING_DATA.groomShortName}
            </span>
          </div>

          <span aria-hidden="true" className="header-ampersand">
            &amp;
          </span>

          <div ref={secondRef} className="header-name-row header-name-row--second">
            <span className="header-name-text" style={{ fontSize: `${fontSize}px` }}>
              {WEDDING_DATA.brideShortName}
            </span>
          </div>

          <span aria-hidden="true" className="header-goldheart3">
            <img src={THEME_IMAGES.goldheart3} alt="" aria-hidden="true" />
          </span>
        </div>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{ left: '-22.6%', top: '-6.7%', width: '62.8%', zIndex: 20 }}
        >
          <span
            className="jasmine-botanical-inner mg-float"
            style={{
              animation: 'mgFloat 6s ease-in-out infinite',
              animationDelay: '0s',
              willChange: 'transform',
            }}
          >
            <img
              src={THEME_IMAGES.flowerDecoration}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{ aspectRatio: '253 / 409' }}
            />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{
            left: '12.1%',
            top: '58.1%',
            width: '42.6%',
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
          }}
        >
          <span
            className="jasmine-botanical-inner mg-float"
            style={{
              animation: 'mgFloat 6.6s ease-in-out infinite',
              animationDelay: '0.5s',
              willChange: 'transform',
            }}
          >
            <img
              src={THEME_IMAGES.leaf1}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{
                aspectRatio: '171.828 / 257.742',
                transform: 'rotate(8.44deg)',
              }}
            />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="jasmine-botanical"
          style={{ left: '59.1%', top: '69.8%', width: '49.4%', zIndex: 20 }}
        >
          <span
            className="jasmine-botanical-inner mg-float"
            style={{
              animation: 'mgFloat 5.6s ease-in-out infinite',
              animationDelay: '0.9s',
              willChange: 'transform',
            }}
          >
            <img
              src={THEME_IMAGES.flower2}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="jasmine-botanical-img"
              style={{ aspectRatio: '199 / 243' }}
            />
          </span>
        </span>
      </div>
    </header>
  );
}
