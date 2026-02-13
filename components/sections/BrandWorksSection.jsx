import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import vodafoneImg from '../../assets/img2/vodafone.jpg';
import redbullImg from '../../assets/img2/redbull.jpg';
import diselImg from '../../assets/img2/disel.jpg';

const projects = [
  {
    id: 1,
    title: 'BRAND CAMPAIGN — VODAFONE PLUS',
    subtitle: 'Lead appearance in a national brand campaign.',
    image: vodafoneImg
  },
  {
    id: 2,
    title: 'FASHION CAMPAIGN — DIESEL',
    subtitle: 'Featured as a campaign model.',
    image: diselImg
  },
  {
    id: 3,
    title: 'LIVE PERFORMANCE — RED BULL SYMPHONIC',
    subtitle: 'Special orchestral performance.',
    image: redbullImg
  }
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={cardRef}
      className="mb-32 md:mb-40 last:mb-0"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
      transition={{ duration: 2, ease: 'easeInOut', delay: index * 0.2 }}
    >
      {/* Large Image */}
      <motion.div
        className="w-full mb-8 overflow-hidden"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto object-cover"
          style={{
            filter: 'contrast(1.05) brightness(0.95)'
          }}
        />
      </motion.div>

      {/* Text Content */}
      <motion.div
        className="text-center space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1.5, delay: index * 0.2 + 0.5 }}
      >
        <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">
          {project.title}
        </h3>
        <p className="text-white/50 text-sm md:text-base uppercase tracking-wider">
          {project.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function BrandWorksSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-32"
    >
      <div className="relative w-full max-w-6xl mx-auto px-8 md:px-16">
        {/* Page Title */}
        <motion.div
          className="text-center mb-24 md:mb-32"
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
            SELECTED VISUAL
            <br />
            & BRAND WORKS
          </motion.h2>
          <motion.p
            className="text-white/40 text-xs uppercase tracking-[0.3em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          >
            PRESENCE OVER PROMOTION
          </motion.p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-0" />
    </section>
  );
}

