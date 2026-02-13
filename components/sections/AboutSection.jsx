import { motion } from 'framer-motion';
import marwanPabloBg from '../../assets/img2/marwan pablobg.png';
import MeltImage from '../MeltImage';
import Prism from '../Prism';

export default function AboutSection({ imageX, imageY, imageOpacity }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Image - fixed position, appears on right side on scroll */}
      <motion.div
        className="fixed inset-0 flex items-center justify-end pr-8 md:pr-16 pointer-events-none z-[6]"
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

      {/* Prism Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0.5}
          glow={1}
        />
      </div>

      <div className="container mx-auto px-8 md:px-16 py-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Left Side - Text Content */}
          <motion.div
            className="text-left space-y-8 order-1 lg:order-1 relative z-10"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            {/* EGYPT I A td •R A.P SCENE */}
            <motion.div
              className="text-white/40 text-xs uppercase tracking-[0.3em]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
               E&nbsp;G&nbsp;Y&nbsp;P&nbsp;T&nbsp;I&nbsp;A&nbsp;N&nbsp;&nbsp;&nbsp;R&nbsp;A&nbsp;P&nbsp;&nbsp;&nbsp;S&nbsp;C&nbsp;E&nbsp;N&nbsp;E
            </motion.div>

            {/* MARWAN PABLO */}
            <motion.h2
              className="text-5xl md:text-7xl font-bold tracking-tighter leading-none text-white uppercase"
              style={{ 
                fontFamily: 'system-ui, -apple-system, sans-serif', 
                letterSpacing: '-0.05em'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4 }}
            >
              <div>
                <div className="text-white/60 text-xs uppercase tracking-wider mb-1">STAGE NAME</div>
              </div>
              MARWAN PABLO
            </motion.h2>

            {/* Stage Name and Real Name */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.6 }}
            >
              
              <div>
                <div className="text-white/60 text-xs uppercase tracking-wider mb-1">REAL NAME</div>
                <div className="text-white text-lg uppercase tracking-wide">MARWAN AHMED</div>
              </div>
            </motion.div>

            {/* Date and Place of Birth */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.8 }}
            >
              D&nbsp;A&nbsp;T&nbsp;E&nbsp;&nbsp;&amp;&nbsp;&nbsp;P&nbsp;L&nbsp;A&nbsp;C&nbsp;E&nbsp;&nbsp;O&nbsp;F&nbsp;&nbsp;B&nbsp;I&nbsp;R&nbsp;T&nbsp;H
              <br />
              <div className="text-white text-2xl">Born: January 21, 1996</div>
              <div className="text-white text-2xl">Birthplace: Alexandria, Egypt</div>
            </motion.div>

            {/* Music Genre */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1 }}
            >
              <div className="text-white/60 text-xs uppercase tracking-wider mb-2">MUSIC GENRE</div>
              <div className="text-white text-base">Hip-Hop / Trap / Rap</div>
            </motion.div>

            {/* Description */}
            <motion.div
              className="text-white/70 text-sm leading-relaxed max-w-md pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1.2 }}
            >
              Started in the underground scene and later broke into the mainstream without diluting his identity
            </motion.div>
          </motion.div>

          {/* Right Side - Placeholder for layout */}
          <div className="order-2 lg:order-2" />
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/30 pointer-events-none z-0" />
    </section>
  );
}
