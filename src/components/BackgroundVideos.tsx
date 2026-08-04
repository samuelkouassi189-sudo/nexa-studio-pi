import { useEffect, useRef, useState } from 'react';

const VIDEOS = [
  '/videos/hero-bg.mp4',
  '/videos/bg-neon.mp4',
  '/videos/bg-sparkle.mp4',
  '/videos/bg-aurora.mp4',
];

/**
 * Fixed full-page video backdrop.
 * Crossfades between clips as the user scrolls through the page.
 */
export default function BackgroundVideos() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      const idx = Math.min(
        VIDEOS.length - 1,
        Math.floor(progress * VIDEOS.length)
      );
      setActive(idx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Keep active video playing; pause inactive to save CPU
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === active) {
        const p = vid.play();
        if (p) p.catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [active]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {VIDEOS.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          src={src}
          className="absolute inset-0 h-full w-full scale-110 object-cover transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
          muted
          loop
          playsInline
          preload={i === 0 ? 'auto' : 'metadata'}
          autoPlay={i === 0}
        />
      ))}

      {/* Global readability overlays */}
      <div className="absolute inset-0 bg-[#0C0C0C]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/50 via-transparent to-[#0C0C0C]/70" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(182,0,168,0.25) 0%, transparent 55%)',
        }}
      />
    </div>
  );
}
