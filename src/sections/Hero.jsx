import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBolt, FaLeaf } from 'react-icons/fa';
import heroImage from '../assets/images/Tranform_Your_Energy_Systems_for_Tomorrows_Demands.jpeg';

const Hero = () => {
  // Advanced Typewriter Logic
  const words = [
    'Energy Systems',
    'Power Infrastructure',
    'Green Technology',
    'Smart Solutions'
  ];

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Main typewriter effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      // Pause at the end for 2 seconds
      const timeout = setTimeout(() => {
        setReverse(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 150, Math.random() * 50));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]"
      id="home"
    >
      {/* Background Image with slight scale for premium feel */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed w-full h-full scale-105"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />

      {/* Refined Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-black/60 to-[#050505]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent" />

      {/* Premium Ambient Glow */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[130px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-20">
        <div className="max-w-4xl">
          {/* Flex Container for Guaranteed Spacing */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', alignItems: 'flex-start' }}>

            {/* Glassmorphic Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ padding: '0.6rem 1.25rem', marginBottom: '1rem' }}
              className="inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl"
            >
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
              </div>
              <span className="text-zinc-200 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
                Next-Generation Energy
              </span>
            </motion.div>

            {/* Headline with Typewriter */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: '0.5rem' }}
              className="text-[3rem] sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tighter text-white leading-[1.05]"
            >
              Transform Your <br />
              <span className="relative inline-block min-h-[1.1em] text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-600">
                {`${words[index].substring(0, subIndex)}`}
                <span className={`absolute inline-block w-[4px] h-[0.9em] bg-emerald-400 ml-1 top-1/2 -translate-y-1/2 ${blink ? 'opacity-100' : 'opacity-0'}`} />
              </span> <br />
              for Tomorrow.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ paddingRight: '1rem', marginTop: '0.5rem' }}
              className="text-lg md:text-xl lg:text-[1.35rem] text-zinc-400 font-light max-w-2xl leading-[1.8]"
            >
              We build intelligent, AI-powered solutions that optimize efficiency, reduce carbon footprint, and future-proof your infrastructure with unmatched precision.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '1.25rem 2.5rem' }}
                className="group relative flex items-center justify-center gap-3 bg-emerald-500 text-emerald-950 font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_0_60px_-15px_rgba(16,185,129,0.7)]"
              >
                {/* Shine effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10 text-[1.1rem]">Get Started</span>
                <FaArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '1.25rem 2.5rem' }}
                className="text-white font-medium rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all active:scale-95 backdrop-blur-sm text-[1.1rem]"
              >
                Explore Solutions
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-medium">Scroll to explore</span>
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ top: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-emerald-500 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
