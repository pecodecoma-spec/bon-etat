import React, { useState, useEffect, useRef } from 'react';

const HERO_VIDEOS = [
  { src: '/videos/video_1.mp4', label: 'BON ÉTAT Campaign Film 1' },
  { src: '/videos/video_2.mp4', label: 'BON ÉTAT Campaign Film 2' },
  { src: '/videos/video_3.mp4', label: 'BON ÉTAT Campaign Film 3' },
];

export const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [aspectRatio, setAspectRatio] = useState<number>(16 / 10);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setProgress(0);
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        video.currentTime = 0;
        if (video.videoWidth && video.videoHeight) {
          setAspectRatio(video.videoWidth / video.videoHeight);
        }
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay fallback handled silently since video is muted
          });
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const handleLoadedMetadata = (idx: number) => {
    const video = videoRefs.current[idx];
    if (idx === activeIndex && video && video.videoWidth && video.videoHeight) {
      setAspectRatio(video.videoWidth / video.videoHeight);
    }
  };

  const handleTimeUpdate = (idx: number) => {
    if (idx !== activeIndex) return;
    const video = videoRefs.current[idx];
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const pct = Math.min(
      100,
      Math.max(0, (video.currentTime / video.duration) * 100)
    );
    setProgress(pct);
  };

  const handleEnded = (idx: number) => {
    if (idx !== activeIndex) return;
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  return (
    <section
      aria-label="BON ÉTAT Editorial Hero Video Carousel"
      className="relative bg-[#ECEAE4] border-b border-[#0F1923]/10 overflow-hidden"
    >
      <div
        className="relative w-full max-w-[1440px] mx-auto max-h-[82vh] overflow-hidden bg-[#ECEAE4]"
        style={{ aspectRatio: `${aspectRatio}` }}
      >
        {HERO_VIDEOS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <video
              key={item.src}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={item.src}
              aria-label={item.label}
              autoPlay={idx === 0}
              muted
              playsInline
              preload="auto"
              controls={false}
              disablePictureInPicture
              onLoadedMetadata={() => handleLoadedMetadata(idx)}
              onTimeUpdate={() => handleTimeUpdate(idx)}
              onEnded={() => handleEnded(idx)}
              className={`absolute inset-0 w-full h-full object-contain object-top transition-opacity duration-500 ease-editorial ${
                isActive
                  ? 'opacity-100 z-10'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          );
        })}

        {/* 3 Sleek Bottom Indicator Bars Synced to Active Video Progress */}
        <div
          role="tablist"
          aria-label="Hero campaign videos"
          className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-2.5 bg-[#111111]/45 backdrop-blur-xs px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border border-white/15"
        >
          {HERO_VIDEOS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            const widthPct = isActive ? progress : isPast ? 100 : 0;

            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Play ${item.label}`}
                onClick={() => setActiveIndex(idx)}
                className="relative h-1 w-8 sm:w-12 bg-white/30 rounded-full overflow-hidden focus:outline-none cursor-pointer"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-white rounded-full transition-[width] duration-100 linear"
                  style={{ width: `${widthPct}%` }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
