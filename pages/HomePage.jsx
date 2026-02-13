import { useState } from 'react';
import { Link } from 'react-router-dom';
import artistProfiles from '../data/artists';
import TargetCursor from '../components/TargetCursor';
import TextPressure from '../components/TextPressure';
import Dither from '../components/Dither';

const hiddenArtists = artistProfiles.map((artist) => ({
  ...artist,
  codename: artist.codename ?? artist.name,
  image: artist.image,
  revealable: true,
}));

const gridTexture =
  'data:image/svg+xml,%3Csvg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3ClinearGradient id="a" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop stop-color="%230b0b0b"/%3E%3Cstop offset="1" stop-color="%23111111"/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="300" height="300" fill="url(%23a)"/%3E%3Cpath d="M20 40 L80 10 L120 90 L200 50 L260 140" stroke="%2380ffbf" stroke-width="6" stroke-opacity="0.15" fill="none"/%3E%3Cpath d="M40 260 L130 210 L190 270 L260 200" stroke="%23ffef80" stroke-width="5" stroke-opacity="0.12" fill="none"/%3E%3Cg stroke="%23ffffff" stroke-opacity="0.05" stroke-width="1"%3E%3Cpath d="M0 60 H300"/%3E%3Cpath d="M0 120 H300"/%3E%3Cpath d="M0 180 H300"/%3E%3Cpath d="M0 240 H300"/%3E%3C/g%3E%3C/svg%3E';

const calligraphyTexture =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"%3E%3Cg fill="none" stroke="%23ffffff" stroke-width="0.4" stroke-opacity="0.12"%3E%3Cpath d="M10 40 Q40 0 80 40 T150 40"/%3E%3Cpath d="M10 120 Q40 80 80 120 T150 120"/%3E%3C/g%3E%3C/svg%3E';

const pixelTexture =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6"%3E%3Ccircle cx="1" cy="1" r="1" fill="%2300ffb3" fill-opacity="0.15"/%3E%3C/svg%3E';

export default function HomePage() {
  const [unlockedIds, setUnlockedIds] = useState(() => new Set());

  const handleUnlock = (event, artistId) => {
    event.preventDefault();
    event.stopPropagation();
    setUnlockedIds((prev) => {
      if (prev.has(artistId)) return prev;
      const updated = new Set(prev);
      updated.add(artistId);
      return updated;
    });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
      {/* Dither Background */}
      <div className="pointer-events-none absolute inset-0 z-0" style={{ width: '100%', height: '100%' }}>
        <Dither
          waveColor={[0.5, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
      </div>

      <div className="relative z-20 mx-auto flex min-h-screen max-w-6xl flex-col items-center px-6 py-16 text-center sm:px-8 lg:px-12">
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="w-full" style={{ height: '120px', minHeight: '120px' }}>
            <TextPressure
              text="EGYPTIAN RAP SCENE"
              flex={true}
              alpha={false}
              stroke={false}
              width={true}
              weight={true}
              italic={true}
              textColor="#ffffff"
              minFontSize={36}
            />
          </div>
          <p className="max-w-3xl text-base text-white/70 sm:text-lg">
            Decode the masked voices shaping the Nile&apos;s underground flow. Tap into encrypted profiles to unlock the next drop.
          </p>
        </div>

        <div className="mt-16 grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {hiddenArtists.map((artist) => {
            const isUnlockable = Boolean(artist.revealable);
            const isUnlocked = unlockedIds.has(artist.id);
            const isLocked = isUnlockable && !isUnlocked;

            const backgroundImageStyle = isLocked
              ? `linear-gradient(120deg, rgba(0, 0, 0, 0.88), rgba(4, 4, 4, 0.72)), url("${artist.image}")`
              : `url("${artist.image}")`;
            const backgroundPosition = artist.imagePosition ?? 'center';

            return (
              <Link
                key={artist.id}
                to={isUnlocked ? `/artist/${artist.slug ?? artist.id}` : '#'}
                aria-disabled={!isUnlocked}
                onClick={(event) => {
                  if (isUnlockable && !isUnlocked) {
                    event.preventDefault();
                    event.stopPropagation();
                  }
                }}
                className="cursor-target group relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-[1px] transition-all duration-300 hover:border-lime-300/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
              >
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-105 ${
                    isLocked ? 'opacity-60 blur-sm' : 'opacity-100 blur-none'
                  }`}
                  style={{ backgroundImage: backgroundImageStyle, backgroundPosition }}
                />
                <div
                  className={`absolute inset-[3px] rounded-2xl border border-white/5 transition duration-500 ${
                    isLocked ? 'bg-black/70 backdrop-blur-md' : 'bg-black/20 backdrop-blur-none'
                  }`}
                />
                <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
                  <span
                    className={`text-6xl font-black text-lime-200 drop-shadow-[0_0_25px_rgba(124,255,176,0.8)] transition-all duration-300 ${
                      isLocked ? 'scale-100 opacity-100 group-hover:scale-110' : 'scale-90 opacity-0'
                    }`}
                  >
                    ?
                  </span>
                  {!isLocked && (
                    <>
                      <p className="mt-3 text-xs uppercase tracking-[0.45em] text-white/90 transition-opacity duration-300">
                        {artist.codename}
                      </p>
                      <span className="mt-2 text-[0.6rem] uppercase tracking-[0.5em] text-pink-200/50">
                        Identity confirmed
                      </span>
                    </>
                  )}
                  {isLocked && (
                    <>
                      <span className="mt-3 text-xs uppercase tracking-[0.45em] text-white/30">
                        Hidden identity
                      </span>
                      <span className="mt-2 text-[0.6rem] uppercase tracking-[0.5em] text-pink-200/50">
                        Unlock to reveal
                      </span>
                    </>
                  )}
                  {isLocked && (
                    <button
                      type="button"
                      onClick={(event) => handleUnlock(event, artist.id)}
                      className="cursor-target mt-4 rounded-full border border-lime-200/60 px-5 py-2 text-[0.6rem] uppercase tracking-[0.4em] text-lime-100 transition hover:border-lime-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-200"
                    >
                      Unlock Rapper
                    </button>
                  )}
                </div>
                <div className="pointer-events-none absolute inset-0 border border-transparent transition group-hover:border-lime-200/60" />
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-lime-200/10 via-transparent to-pink-400/10 blur-3xl" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

