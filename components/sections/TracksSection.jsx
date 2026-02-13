import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import elMabda2Img from '../../assets/img2/EL MABDA2.webp';
import denametImg from '../../assets/img2/DENAMET .webp';
import matafetchImg from '../../assets/img2/MATAFETCH.webp';
import lellyYahImg from '../../assets/img2/LELLY YAH.webp';
import sindibadImg from '../../assets/img2/SINDIBAD.webp';
import karmaImg from '../../assets/img2/KARMA.webp';

const tracks = [
  {
    id: 1,
    name: 'EL MABDA2',
    streams: '25M+',
    artwork: elMabda2Img
  },
  {
    id: 2,
    name: 'DENAMET',
    streams: '22.7M+',
    artwork: denametImg
  },
  {
    id: 3,
    name: 'MATAFETCH',
    streams: '21.5M+',
    artwork: matafetchImg
  },
  {
    id: 4,
    name: 'LELLY YAH',
    streams: '21.6M+',
    artwork: lellyYahImg
  },
  {
    id: 5,
    name: 'SINDIBAD',
    streams: '17.3M+',
    artwork: sindibadImg
  },
  {
    id: 6,
    name: 'KARMA',
    streams: '16.5M+',
    artwork: karmaImg
  }
];

function Waveform({ isPlaying, progress }) {
  return (
    <div className="relative w-full h-[2px] mt-3 overflow-hidden">
      <div className="absolute inset-0 bg-white/10" />
      <motion.div
        className="absolute left-0 top-0 h-full bg-white/40"
        style={{
          width: `${progress}%`
        }}
        initial={{ width: 0 }}
        animate={{ width: isPlaying ? `${progress}%` : 0 }}
        transition={{ duration: 0.1, ease: 'linear' }}
      />
    </div>
  );
}

function TrackCard({ track, isPlaying, onPlay, onPause, currentTrackId }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showWaveform, setShowWaveform] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const isActive = currentTrackId === track.id && isPlaying;

  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        const currentProgress = (audio.currentTime / audio.duration) * 100;
        setProgress(currentProgress);
      }
    };

    const handleTimeUpdate = () => updateProgress();
    const handleEnded = () => {
      setProgress(0);
      onPause();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onPause]);

  useEffect(() => {
    if (audioRef.current) {
      if (isActive) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
        if (currentTrackId !== track.id) {
          audioRef.current.currentTime = 0;
          setProgress(0);
        }
      }
    }
  }, [isActive, currentTrackId, track.id]);

  const handleClick = () => {
    if (isActive) {
      onPause();
    } else {
      onPlay(track.id);
    }
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      onMouseEnter={() => {
        setIsHovered(true);
        setShowWaveform(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (!isActive) {
          setShowWaveform(false);
        }
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      onClick={handleClick}
    >
      {/* Hidden audio element - add audioUrl when available */}
      <audio
        ref={audioRef}
        preload="none"
        src={track.audioUrl}
      />

      {/* Artwork */}
      <div className="relative w-full aspect-square mb-4 overflow-hidden">
        <img
          src={track.artwork}
          alt={track.name}
          className="w-full h-full object-cover"
          style={{
            filter: 'contrast(1.1) brightness(0.95)'
          }}
        />
        
        {/* Play button overlay - appears on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-black/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {isActive ? (
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-white" />
                  <div className="w-1 h-3 bg-white" />
                </div>
              ) : (
                <div className="w-0 h-0 border-l-[6px] border-l-white border-y-[4px] border-y-transparent ml-0.5" />
              )}
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Track Name */}
      <h3 className="text-white text-lg md:text-xl font-bold uppercase tracking-tighter mb-1">
        {track.name}
      </h3>

      {/* Stream Count */}
      <p className="text-white/40 text-xs uppercase tracking-wider mb-2">
        {track.streams} streams
      </p>

      {/* Waveform - appears on hover or when playing */}
      {(showWaveform || isActive) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <Waveform isPlaying={isActive} progress={progress} />
        </motion.div>
      )}
    </motion.div>
  );
}

export default function TracksSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });
  const [currentTrackId, setCurrentTrackId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = (trackId) => {
    if (currentTrackId !== trackId) {
      setCurrentTrackId(trackId);
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-32"
    >
      <div className="relative w-full max-w-7xl mx-auto px-8 md:px-16">
        {/* Page Title */}
        <motion.div
          className="text-center mb-20 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        >
          <motion.h2
            className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-6"
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.05em',
              lineHeight: 0.9
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 2.5, ease: 'easeOut', delay: 0.3 }}
          >
            MOST LISTENED TRACKS
          </motion.h2>
          <motion.p
            className="text-white/40 text-xs uppercase tracking-[0.3em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          >
            Measured by real listens
          </motion.p>
        </motion.div>

        {/* Tracks Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
              transition={{ duration: 1.5, delay: 0.7 + index * 0.1, ease: 'easeOut' }}
            >
              <TrackCard
                track={track}
                isPlaying={isPlaying}
                onPlay={handlePlay}
                onPause={handlePause}
                currentTrackId={currentTrackId}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-0" />
    </section>
  );
}
