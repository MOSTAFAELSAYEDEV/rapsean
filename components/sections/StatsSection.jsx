import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  {
    id: 1,
    label: 'TOTAL TRACKS',
    value: 45,
    suffix: '+'
  },
  {
    id: 2,
    label: 'SPOTIFY MONTHLY LISTENERS',
    value: 983000,
    suffix: '+'
  },
  {
    id: 3,
    label: 'SOCIAL FOLLOWERS',
    value: 1800000,
    suffix: '+'
  },
  {
    id: 4,
    label: 'MOST LISTENING COUNTRIES',
    type: 'typing',
    countries: ['EGYPT', 'SAUDI ARABIA', 'UAE', 'GERMANY']
  }
];

function AnimatedNumber({ value, suffix, isVisible, hasAnimated }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible && !hasAnimated) {
      setDisplayValue(0);
      return;
    }

    // If already animated, show final value immediately
    if (hasAnimated) {
      setDisplayValue(value);
      return;
    }

    const duration = 2500; // 2.5 seconds
    const startTime = Date.now();
    const startValue = 0;
    const endValue = value;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startValue + (endValue - startValue) * eased);
      
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, value, hasAnimated]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="text-center">
      <div className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
        {formatNumber(displayValue)}{suffix}
      </div>
    </div>
  );
}

function TypingEffect({ countries, isVisible, hasAnimated }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (hasAnimated) {
      // Show all countries in a list when fixed
      return;
    }

    if (!isVisible) {
      setDisplayText('');
      setCurrentIndex(0);
      setIsTyping(false);
      setIsFading(false);
      return;
    }

    let timeoutId;
    let currentWord = countries[currentIndex];
    let charIndex = 0;

    const typeNextChar = () => {
      if (charIndex < currentWord.length) {
        setDisplayText(currentWord.substring(0, charIndex + 1));
        charIndex++;
        setIsTyping(true);
        setIsFading(false);
        timeoutId = setTimeout(typeNextChar, 120); // Slow typing speed
      } else {
        // Word complete, pause then fade
        setIsTyping(false);
        timeoutId = setTimeout(() => {
          setIsFading(true);
          timeoutId = setTimeout(() => {
            // Move to next word
            setCurrentIndex((prev) => (prev + 1) % countries.length);
            setDisplayText('');
            charIndex = 0;
            setIsFading(false);
          }, 800); // Fade out duration
        }, 1200); // Pause after word completes
      }
    };

    typeNextChar();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isVisible, currentIndex, countries, hasAnimated]);

  if (hasAnimated) {
    // Show all countries when fixed
    return (
      <div className="text-center space-y-4">
        {countries.map((country, idx) => (
          <motion.div
            key={idx}
            className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: idx * 0.2 }}
          >
            {country}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="text-center">
      <motion.div
        className="text-6xl md:text-8xl font-bold text-white tracking-tighter uppercase"
        animate={{
          opacity: isFading ? 0 : 1
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}
      >
        {displayText}
      </motion.div>
    </div>
  );
}

function StatItem({ stat, isActive, index, hasAnimated }) {
  if (hasAnimated) {
    // Fixed layout - show all stats
    return (
      <motion.div
        className="flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: index * 0.15, ease: 'easeOut' }}
      >
        <div className="text-white/40 text-xs uppercase tracking-[0.4em] mb-8">
          {stat.label}
        </div>

        {stat.type === 'typing' ? (
          <TypingEffect countries={stat.countries} isVisible={true} hasAnimated={true} />
        ) : (
          <AnimatedNumber 
            value={stat.value} 
            suffix={stat.suffix} 
            isVisible={true}
            hasAnimated={true}
          />
        )}
      </motion.div>
    );
  }

  // Carousel mode
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: isActive ? 1 : 0,
        y: isActive ? 0 : 30
      }}
      transition={{
        duration: 1.5,
        ease: 'easeOut'
      }}
    >
      <motion.div
        className="text-white/40 text-xs uppercase tracking-[0.4em] mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {stat.label}
      </motion.div>

      {stat.type === 'typing' ? (
        <TypingEffect countries={stat.countries} isVisible={isActive} hasAnimated={false} />
      ) : (
        <AnimatedNumber 
          value={stat.value} 
          suffix={stat.suffix} 
          isVisible={isActive}
          hasAnimated={false}
        />
      )}
    </motion.div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasCompletedCycle, setHasCompletedCycle] = useState(false);

  useEffect(() => {
    if (!isInView || hasCompletedCycle) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % stats.length;
        // After showing all stats once, switch to fixed layout
        if (next === 0) {
          setHasCompletedCycle(true);
          clearInterval(interval);
          return prev; // Keep last stat visible during transition
        }
        return next;
      });
    }, 5000); // Change stat every 5 seconds

    return () => clearInterval(interval);
  }, [isInView, hasCompletedCycle]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="relative w-full max-w-7xl mx-auto px-8 md:px-16 py-32">
        {hasCompletedCycle ? (
          // Fixed layout - all stats distributed
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            {stats.map((stat, index) => (
              <StatItem
                key={stat.id}
                stat={stat}
                isActive={true}
                index={index}
                hasAnimated={true}
              />
            ))}
          </div>
        ) : (
          // Carousel mode
          <div className="relative h-[400px] md:h-[500px]">
            {stats.map((stat, index) => (
              <StatItem
                key={stat.id}
                stat={stat}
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
