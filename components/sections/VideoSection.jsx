import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import dijavuVideo from '../../assets/vid/dijavu .mp4';

export default function VideoSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Title - Above Video */}
      <motion.div
        className="absolute top-19 md:top-25 left-0 right-0 flex items-center justify-center z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
      >
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-6"
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '-0.05em',
            lineHeight: 0.9,
            textShadow: '0 0 30px rgba(0,0,0,0.8)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 2.5, ease: 'easeOut', delay: 0.3 }}
        >
          <span className="block text-center w-full">
            THIS IS MARWAN PABLO'S <br /> BEST MUSIC VIDEO
          </span>
        </motion.h2>
      </motion.div>

      {/* Full Page Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src={dijavuVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            filter: 'brightness(0.7) contrast(1.1)'
          }}
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none z-5" />
    </section>
  );
}

