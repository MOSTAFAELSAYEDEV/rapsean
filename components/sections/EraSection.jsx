import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const eras = [
  {
    id: 1,
    title: 'THE SILENCE',
    subtitle: 'Before everyone listened.'
  },
  {
    id: 2,
    title: 'THE RISE',
    subtitle: 'No introduction needed.'
  },
  {
    id: 3,
    title: 'THE WEIGHT',
    subtitle: 'Pressure looks good on him.'
  }
];

function EraCard({ era, isActive, index, hasAnimated }) {
  if (hasAnimated) {
    // Fixed layout - show all ERAs
    return (
      <motion.div
        className="flex flex-col items-center justify-center text-center space-y-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: index * 0.15, ease: 'easeInOut' }}
      >
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter"
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '-0.05em',
            lineHeight: 0.9
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
        >
          {era.title}
        </motion.h2>

        <motion.p
          className="text-white/50 text-base md:text-lg uppercase tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: index * 0.15 + 0.6, ease: 'easeOut' }}
        >
          {era.subtitle}
        </motion.p>
      </motion.div>
    );
  }

  // Carousel mode
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: isActive ? 1 : 0,
        y: isActive ? 0 : 40
      }}
      transition={{
        duration: 1.5,
        ease: 'easeInOut'
      }}
    >
      <motion.div
        className="text-center space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
      >
        <motion.h2
          className="text-7xl md:text-9xl font-bold text-white uppercase tracking-tighter"
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '-0.05em',
            lineHeight: 0.9
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 20
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
            delay: 0.3
          }}
        >
          {era.title}
        </motion.h2>

        <motion.p
          className="text-white/50 text-lg md:text-xl uppercase tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 20
          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut',
            delay: 0.6
          }}
        >
          {era.subtitle}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function EraSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasCompletedCycle, setHasCompletedCycle] = useState(false);

  useEffect(() => {
    if (!isInView || hasCompletedCycle) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % eras.length;
        // After showing all ERAs once, switch to fixed layout
        if (next === 0) {
          setHasCompletedCycle(true);
          clearInterval(interval);
          return prev; // Keep last ERA visible during transition
        }
        return next;
      });
    }, 4000); // Change ERA every 4 seconds

    return () => clearInterval(interval);
  }, [isInView, hasCompletedCycle]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="relative w-full max-w-7xl mx-auto px-8 md:px-16 py-32">
        {hasCompletedCycle ? (
          // Fixed layout - all ERAs distributed
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-center">
            {eras.map((era, index) => (
              <EraCard
                key={era.id}
                era={era}
                isActive={true}
                index={index}
                hasAnimated={true}
              />
            ))}
          </div>
        ) : (
          // Carousel mode
          <div className="relative h-[500px] md:h-[600px]">
            {eras.map((era, index) => (
              <EraCard
                key={era.id}
                era={era}
                isActive={isInView && currentIndex === index}
                index={index}
                hasAnimated={false}
              />
            ))}
          </div>
        )}
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-0" />
    </section>
  );
}
