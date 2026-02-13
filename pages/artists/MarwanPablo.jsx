import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import Aurora from '../../components/Aurora';
import EntrySection from '../../components/sections/EntrySection';
import AboutSection from '../../components/sections/AboutSection';
import StatsSection from '../../components/sections/StatsSection';
import EraSection from '../../components/sections/EraSection';
import VideoSection from '../../components/sections/VideoSection';
import BrandWorksSection from '../../components/sections/BrandWorksSection';
import TracksSection from '../../components/sections/TracksSection';

export default function MarwanPabloPage() {
  const containerRef = useRef(null);
  const entryRef = useRef(null);
  const aboutRef = useRef(null);
  
  // Track scroll progress for EntrySection
  const { scrollYProgress: entryScrollProgress } = useScroll({
    target: entryRef,
    offset: ["start start", "end start"]
  });

  // Track scroll progress for AboutSection
  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ["start start", "end start"]
  });

  // Image transition for EntrySection: move further right as you scroll down
  // Now, X moves from 0vw to 40vw as you scroll, for more pronounced right movement
  const entryImageX = useTransform(entryScrollProgress, [0, 1], ['0vw', '40vw']);
  const entryImageY = useTransform(entryScrollProgress, [0, 1], ['0vh', '20vh']);
  const entryOpacity = useTransform(entryScrollProgress, [0, 0.6, 1], [1, 1, -5]);

  // Image transition for AboutSection: move image a little more left (smaller x value)
  const aboutImageX = useTransform(aboutScrollProgress, [0, 0.20, 1], ['4vw', '4vw', '4vw']);
  // The Y transform is even more negative than before, to sit higher on the page as you scroll
  const aboutImageY = useTransform(aboutScrollProgress, [0, 0.5, 1], ['-18vh', '-18vh', '-18vh']);
  const aboutOpacity = useTransform(aboutScrollProgress, [0,0.04, 0.9, 0, 1], [0, 1,0, 0, 0]);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-[#040404]">
      {/* Aurora Background */}
      <div className="fixed inset-0 z-0">
        <Aurora
          colorStops={["#00FF88", "#0066FF", "#FF3333"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.2}
        />
      </div>
      
      {/* Content goes here - positioned above the aurora */}
      <div className="relative z-10">
        <div ref={entryRef}>
          <EntrySection 
            imageX={entryImageX}
            imageY={entryImageY}
            imageOpacity={entryOpacity}
          />
        </div>
        <div ref={aboutRef}>
          <AboutSection 
            imageX={aboutImageX}
            imageY={aboutImageY}
            imageOpacity={aboutOpacity}
          />
        </div>
        <StatsSection />
        <EraSection />
        <VideoSection />
        <BrandWorksSection />
        <TracksSection />
      </div>
    </div>
  );
}
