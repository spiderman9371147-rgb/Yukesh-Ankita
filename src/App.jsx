import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from './data/weddingData';
import EnvelopeCover from './components/EnvelopeCover';
import HeaderSection from './components/HeaderSection';
import CeremonySection from './components/CeremonySection';
import PhotoGallery from './components/PhotoGallery';
import ReceptionSection from './components/ReceptionSection';
import RsvpSection from './components/RsvpSection';
import VenueSection from './components/VenueSection';
import FooterSection, { FooterBottomBotanicals } from './components/FooterSection';
import MusicButton from './components/MusicButton';
import LightboxModal from './components/LightboxModal';
import RsvpModal from './components/RsvpModal';

export default function App() {
  const [isOpened, setIsOpened] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('open') === '1';
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.play()?.catch(() => {});
    } catch {
      // Ignore autoplay errors
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play()?.catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  return (
    <div dir="ltr" lang="en" className="invitation-root">
      <audio
        ref={audioRef}
        src={WEDDING_DATA.musicSrc}
        preload="auto"
        loop
        style={{ display: 'none' }}
      />

      {!isOpened && (
        <EnvelopeCover
          onStartMusic={startMusic}
          onOpen={() => setIsOpened(true)}
        />
      )}

      {isOpened && (
        <div className="invitation-shell">
          <main className="invitation-shell">
            <div
              className="jasmine-template-wrapper"
              data-testid="jasmine-green-template"
            >
              <div data-showcase-root="" className="jasmine-root-card">
                <div aria-hidden="true" className="jasmine-paper-overlay" />

                <FooterBottomBotanicals />

                <div className="jasmine-content-stack">
                  <HeaderSection />
                  <CeremonySection />
                  <PhotoGallery onOpenLightbox={(idx) => setLightboxIndex(idx)} />
                  <ReceptionSection />
                  <RsvpSection onOpenRsvp={() => setRsvpOpen(true)} />
                  <VenueSection />
                  <FooterSection />
                </div>

                <LightboxModal
                  index={lightboxIndex}
                  onClose={() => setLightboxIndex(null)}
                  onSelect={(idx) => setLightboxIndex(idx)}
                />
              </div>
            </div>
          </main>

          <MusicButton isPlaying={isPlaying} onToggle={toggleMusic} />

          <RsvpModal
            isOpen={rsvpOpen}
            onClose={() => setRsvpOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
