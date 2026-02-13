import { motion } from 'framer-motion';
import marwanPabloBg from '../../assets/img2/marwan pablobg.png';
import MeltImage from '../MeltImage';

export default function EntrySection({ imageX, imageY, imageOpacity }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Image - centered, moves to right on scroll */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none z-[5]"
        style={{
          x: imageX,
          y: imageY,
          opacity: imageOpacity,
          willChange: 'transform'
        }}
      >
        <div className="h-[90vh] flex items-center justify-center">
          <MeltImage 
            src={marwanPabloBg} 
            alt="Marwan Pablo"
            width="auto"
            className="h-[90vh] w-auto"
          />
        </div>
      </motion.div>

      {/* Text Overlay - positioned over image */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: 'easeOut', delay: 1 }}
      >
        <motion.h1
          className="text-[12vw] md:text-[8vw] font-bold tracking-tighter leading-none text-white uppercase relative z-20"
          style={{ 
            fontFamily: 'system-ui, -apple-system, sans-serif', 
            letterSpacing: '-0.05em',
            textShadow: '0 0 40px rgba(0,0,0,0.5)'
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.5, ease: 'easeOut', delay: 1.3 }}
        >
          MARWAN PABLO
        </motion.h1>
        
        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2.5 }}
        >
          <motion.div
            className="w-1 h-16 mx-auto bg-white/20"
            animate={{ 
              height: [64, 32, 64],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>
      </motion.div>

      {/* Subtle dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none z-5" />
    </section>
  );
}
