import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { FaArrowRight, FaBolt, FaLeaf, FaCogs, FaProjectDiagram, FaGlobeEurope, FaMicrochip, FaTimes, FaCheckCircle, FaRocket, FaGlobe, FaBuilding, FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import heroImage from '../../assets/images/Tranform_Your_Energy_Systems_for_Tomorrows_Demands.jpeg';
import aboutImage from '../../assets/images/Section_Image.jpeg';
import { achievementsData, productsData, projectsData, testimonialsData } from '../../data/data';

export const Hero = () => {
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
              style={{ padding: '0.75rem 1.5rem', marginBottom: '1.5rem' }}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/30 backdrop-blur-xl shadow-2xl hover:border-emerald-500/50 transition-all duration-300"
            >
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]"></span>
              </div>
              <span className="text-emerald-300 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase">
                Next-Generation Energy
              </span>
            </motion.div>

            {/* Headline with Typewriter */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: '0.5rem' }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] drop-shadow-lg"
            >
              Transform Your <br />
              <span className="relative inline-block min-h-[1.1em] text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 font-black">
                {`${words[index].substring(0, subIndex)}`}
                <span className={`absolute inline-block w-1 h-[0.95em] bg-emerald-400 ml-2 top-1/2 -translate-y-1/2 rounded-sm ${blink ? 'opacity-100' : 'opacity-0'}`} />
              </span> <br />
              <span className="text-white">for Tomorrow.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ paddingRight: '1rem', marginTop: '1rem' }}
              className="text-lg md:text-xl lg:text-2xl text-zinc-300 font-light max-w-3xl leading-relaxed tracking-wide"
            >
              We build intelligent, AI-powered solutions that optimize efficiency, reduce carbon footprint, and future-proof your infrastructure with <span className="text-emerald-400 font-semibold">unmatched precision</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '1.3rem 2.8rem', fontSize: '1.05rem' }}
                className="group relative flex items-center justify-center gap-3 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.6)]"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10">Get Started</span>
                <FaArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <button
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '1.3rem 2.8rem', fontSize: '1.05rem' }}
                className="group relative flex items-center justify-center font-semibold rounded-lg border-2 border-emerald-500/50 text-white hover:border-emerald-400/80 hover:bg-emerald-500/10 transition-all active:scale-95 backdrop-blur-md text-[1.05rem] hover:shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
              >
                <span className="relative z-10">Explore Solutions</span>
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

export const About = () => {
  const features = [
    {
      icon: <FaLeaf className="w-6 h-6" />,
      title: 'Sustainable Solutions',
      description: 'Eco-friendly battery systems and renewable technologies that reduce environmental impact.',
      accent: 'from-emerald-500/20 to-teal-500/0',
      color: 'emerald',
      borderColor: 'border-emerald-500/30',
      bgColor: 'bg-emerald-500/5'
    },
    {
      icon: <FaBolt className="w-6 h-6" />,
      title: 'AI-Powered Innovation',
      description: 'Intelligent inverters and automation devices optimized for maximum efficiency.',
      accent: 'from-yellow-500/20 to-orange-500/0',
      color: 'yellow',
      borderColor: 'border-yellow-500/30',
      bgColor: 'bg-yellow-500/5'
    },
    {
      icon: <FaMicrochip className="w-6 h-6" />,
      title: 'Smart Integration',
      description: 'IoT automation and smart grid integration for seamless energy management.',
      accent: 'from-blue-500/20 to-indigo-500/0',
      color: 'blue',
      borderColor: 'border-blue-500/30',
      bgColor: 'bg-blue-500/5'
    }
  ];

  const stats = [
    { label: 'Innovation Focus', value: 'Solid-State Tech', icon: <FaCogs /> },
    { label: 'Global Standard', value: 'Smart Grid Ready', icon: <FaGlobeEurope /> },
    { label: 'Future-Proof', value: 'EV Infrastructure', icon: <FaProjectDiagram /> }
  ];

  return (
    <section className="relative py-20 md:py-32 lg:py-48 overflow-hidden bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" id="about">
      {/* Animated Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Accent Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(16,185,129,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="max-w-5xl mx-auto mb-20 md:mb-32 lg:mb-40">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6 md:mb-8"
          >
            <motion.div 
              className="h-1 w-12 md:w-16 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 'auto' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <span className="text-emerald-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-bold">
              Engineering the Future
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 tracking-tight leading-[1.1]"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">RYM Grenergy</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-zinc-400 font-light leading-relaxed max-w-4xl"
          >
            Leading the future of sustainable energy solutions through architectural innovation and intelligent systems.
          </motion.p>
        </div>

        {/* Operations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center mb-28 md:mb-40 lg:mb-48">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group order-2 lg:order-1"
          >
            <motion.div 
              className="absolute -inset-6 bg-gradient-to-br from-emerald-500/20 to-blue-500/10 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              animate={{ 
                boxShadow: [
                  '0 0 60px rgba(16,185,129,0.1)',
                  '0 0 80px rgba(16,185,129,0.15)',
                  '0 0 60px rgba(16,185,129,0.1)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div className="relative rounded-[2.5rem] overflow-hidden border border-emerald-500/20 lg:border-white/10 ring-1 ring-emerald-500/10 shadow-2xl aspect-[4/3] md:aspect-[3/2]">
              <img
                src={aboutImage}
                alt="Tactical Energy Operations"
                className="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Tactical Energy Operations Label */}
              <motion.div 
                className="absolute top-6 left-6 right-6"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="bg-black/70 backdrop-blur-xl border border-emerald-500/40 px-4 py-3 rounded-xl hover:border-emerald-500/80 transition-all duration-300">
                  <span className="text-emerald-300 font-bold text-sm tracking-widest uppercase">
                    ◆ Tactical Energy Operations
                  </span>
                </div>
              </motion.div>

              {/* Floating Stat Overlay */}
              <motion.div 
                className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 grid grid-cols-3 gap-3 md:gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                {[
                  { label: 'Innovation Focus', value: 'Solid-State Tech', icon: <FaCogs /> },
                  { label: 'Global Standard', value: 'Smart Grid Ready', icon: <FaGlobeEurope /> },
                  { label: 'Future-Proof', value: 'EV Infrastructure', icon: <FaProjectDiagram /> }
                ].map((stat, i) => (
                  <motion.div 
                    key={i} 
                    className="bg-black/60 hover:bg-black/80 backdrop-blur-xl border border-emerald-500/30 hover:border-emerald-500/60 p-3 md:p-4 rounded-xl transition-all duration-300 cursor-pointer group/stat"
                    whileHover={{ scale: 1.05, translateY: -4 }}
                  >
                    <div className="text-emerald-400 text-base md:text-lg mb-2 flex justify-center group-hover/stat:scale-110 transition-transform duration-300">{stat.icon}</div>
                    <div className="text-[10px] md:text-xs text-zinc-300 uppercase tracking-wider leading-tight font-medium">{stat.value}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.span 
              className="text-emerald-400 font-mono text-xs md:text-sm mb-6 md:mb-8 block tracking-widest uppercase font-bold flex items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              RYM Grenergy Operations
            </motion.span>
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 md:mb-10 leading-[1.2] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Innovative Tech
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400"
              >
                Company Specializing in Sustainable Energy
              </motion.span>
            </h3>

            <motion.div 
              className="space-y-5 md:space-y-6 text-zinc-400 text-sm md:text-base lg:text-lg leading-relaxed font-light mb-10 md:mb-14"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="leading-loose text-zinc-300 group">
                RYM Grenergy is an innovative tech company specialising in <span className="text-emerald-400 font-semibold">sustainable energy solutions</span>, smart automation, and renewable technologies. We develop <span className="text-white font-medium">eco-friendly battery systems</span>, AI-powered inverters, and IoT automation devices to optimize energy efficiency and reduce environmental impact.
              </p>
              <p className="leading-loose">
                RYM is actively working on <span className="text-emerald-300 font-semibold">solid-state battery technology</span>, smart grid integration, and EV testbeds, collaborating with industry leaders to drive the future of green energy and smart infrastructure.
              </p>
            </motion.div>

            <motion.button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 md:px-10 py-3.5 md:py-4 rounded-full border border-emerald-500/50 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 text-emerald-300 font-bold hover:text-white overflow-hidden transition-all duration-300 flex items-center gap-3 active:scale-95 text-sm md:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Learn More About Operations
                <FaArrowRight className="text-xs group-hover:translate-x-1 group-hover:rotate-45 transition-all duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full" />
            </motion.button>
          </motion.div>
        </div>

        {/* Features Divider */}
        <motion.div 
          className="w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mb-20 md:mb-28 lg:mb-36"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ originX: 0.5 }}
        />

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="relative group h-full"
              >
                {/* Animated Background Glow */}
                <motion.div 
                  className={`absolute -inset-0.5 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl`}
                  animate={{
                    opacity: [0, 0.3, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
                
                <div className={`relative h-full min-h-[340px] p-8 md:p-10 rounded-3xl ${feature.bgColor} border ${feature.borderColor} backdrop-blur-sm hover:border-opacity-60 transition-all duration-500 flex flex-col items-start gap-6 group-hover:bg-opacity-10 overflow-hidden`}>
                  
                  {/* Animated Top Border Line */}
                  <motion.div
                    className={`absolute top-0 left-0 h-1 bg-gradient-to-r ${
                      index === 0 ? 'from-emerald-400 to-teal-400' :
                      index === 1 ? 'from-yellow-400 to-orange-400' :
                      'from-blue-400 to-indigo-400'
                    }`}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.15, duration: 0.8 }}
                  />

                  {/* Icon Container */}
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.bgColor} border ${feature.borderColor} flex items-center justify-center text-2xl transition-all duration-500 group-hover:scale-125 group-hover:shadow-lg relative`}
                    whileHover={{ rotate: 12 }}
                  >
                    <span className={`${
                      index === 0 ? 'text-emerald-400' :
                      index === 1 ? 'text-yellow-400' :
                      'text-blue-400'
                    }`}>
                      {feature.icon}
                    </span>
                    <motion.div
                      className={`absolute inset-0 rounded-2xl opacity-20 ${feature.bgColor}`}
                      animate={{ 
                        boxShadow: [
                          `0 0 20px ${
                            index === 0 ? 'rgba(16,185,129,0)' :
                            index === 1 ? 'rgba(250,204,21,0)' :
                            'rgba(59,130,246,0)'
                          }`,
                          `0 0 30px ${
                            index === 0 ? 'rgba(16,185,129,0.4)' :
                            index === 1 ? 'rgba(250,204,21,0.4)' :
                            'rgba(59,130,246,0.4)'
                          }`,
                          `0 0 20px ${
                            index === 0 ? 'rgba(16,185,129,0)' :
                            index === 1 ? 'rgba(250,204,21,0)' :
                            'rgba(59,130,246,0)'
                          }`
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h4 className={`text-xl md:text-2xl font-bold text-white group-hover:${
                      index === 0 ? 'text-emerald-400' :
                      index === 1 ? 'text-yellow-400' :
                      'text-blue-400'
                    } transition-colors leading-tight mb-4 duration-300`}>
                      {feature.title}
                    </h4>

                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed group-hover:text-zinc-200 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom Accent Bar */}
                  <motion.div
                    className="mt-auto pt-6 w-full overflow-hidden"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.15, duration: 0.8 }}
                  >
                    <div className={`h-1 w-full bg-gradient-to-r ${
                      index === 0 ? 'from-emerald-400 to-teal-400' :
                      index === 1 ? 'from-yellow-400 to-orange-400' :
                      'from-blue-400 to-indigo-400'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full`} />
                  </motion.div>

                  {/* Hover Corner Indicator */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FaArrowRight className={`text-lg ${
                      index === 0 ? 'text-emerald-400' :
                      index === 1 ? 'text-yellow-400' :
                      'text-blue-400'
                    }`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Features = () => {
  const features = [
    {
      id: 1,
      icon: '🌿',
      title: 'Sustainable Solutions',
      description: 'Eco-friendly battery systems and renewable technologies that reduce environmental impact.'
    },
    {
      id: 2,
      icon: '⚡',
      title: 'AI-Powered Innovation',
      description: 'Intelligent inverters and automation devices optimized for maximum efficiency.'
    },
    {
      id: 3,
      icon: '💻',
      title: 'Smart Integration',
      description: 'IoT automation and smart grid integration for seamless energy management.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px] bg-[#0a0a0a]" id="features">
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
        {/* Section Header */}
        <motion.div
          className="text-center mb-[50px] md:mb-[80px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Core Solutions</span>
          </h2>
          <p className="text-[1rem] md:text-[1.1rem] text-[#a0a0a0] max-w-[600px] mx-auto">
            Delivering cutting-edge technologies for a sustainable future
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-[30px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              className="group relative bg-[#111111] border border-[#222222] rounded-[20px] p-8 md:p-10 flex flex-col items-start transition-all duration-300 hover:border-[#10b981] hover:shadow-[0_20px_40px_rgba(16,185,129,0.1)] hover:-translate-y-2"
              variants={cardVariants}
            >
              {/* Icon Background */}
              <div className="relative mb-6">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-[16px] border border-[#10b981]/30 bg-[#10b981]/5 flex items-center justify-center text-4xl md:text-5xl transition-all duration-300 group-hover:bg-[#10b981]/15 group-hover:border-[#10b981]/60">
                  {feature.icon}
                </div>
                <div className="absolute inset-0 rounded-[16px] bg-gradient-to-br from-[#10b981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"></div>
              </div>

              {/* Title */}
              <h3 className="text-[1.3rem] md:text-[1.5rem] font-bold text-white mb-3 md:mb-4 leading-[1.3]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[0.95rem] md:text-[1rem] text-[#b0b0b0] leading-[1.7] flex-grow">
                {feature.description}
              </p>

              {/* Animated Border Effect */}
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-[#10b981]/0 to-[#10b981]/0 group-hover:from-[#10b981]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Accent */}
        <motion.div
          className="mt-[60px] md:mt-[80px] h-[1px] bg-gradient-to-r from-transparent via-[#10b981]/30 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ originX: 0.5 }}
        ></motion.div>
      </div>
    </section>
  );
};

export const Achievements = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const featuredAchievement = achievementsData[0];
  const otherAchievements = achievementsData.slice(1);

  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px] bg-[#0a0a0a]" id="achievements">
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Achievements</span>
          </h2>
        </motion.div>

        <div className="mt-[40px] md:mt-[60px]">
          {/* Featured Achievement - Large Card */}
          <motion.div
            className="relative grid grid-cols-1 md:grid-cols-2 gap-0 bg-[#111111] border border-[#222222] rounded-[16px] md:rounded-[24px] overflow-hidden mb-[30px] md:mb-[40px] md:min-h-[500px] group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[250px] md:h-[300px] lg:h-auto overflow-hidden">
              <img src={featuredAchievement.image} alt={featuredAchievement.title} className="w-full h-full object-cover block transition-transform duration-[600ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 pointer-events-none"></div>
            </div>
            <div className="flex flex-col justify-center p-[30px_24px] md:p-[40px_32px] lg:p-[60px] gap-4 md:gap-5">
              <span className="inline-block px-3.5 md:px-4 py-1.5 bg-[#00ff88]/10 border border-[#00ff88]/30 rounded-full text-[#10b981] text-[0.8rem] md:text-[0.85rem] font-semibold uppercase tracking-[1px] w-fit">{featuredAchievement.category}</span>
              <h3 className="text-[1.5rem] md:text-[1.8rem] lg:text-[clamp(2rem,3vw,2.5rem)] leading-[1.2] m-0 text-white font-bold font-heading">{featuredAchievement.title}</h3>
              <p className="text-[0.95rem] md:text-[1rem] lg:text-[1.1rem] leading-[1.7] md:leading-[1.8] text-[#e0e0e0] m-0">{featuredAchievement.description}</p>
            </div>
          </motion.div>

          {/* Other Achievements - Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5 md:gap-6 lg:gap-[30px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {otherAchievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                className="bg-[#111111] border border-[#222222] flex-col flex rounded-[16px] overflow-hidden transition-all duration-300 h-full group hover:border-[#10b981] hover:-translate-y-2.5 hover:shadow-[0_20px_40px_rgba(0,255,136,0.15)]"
                variants={cardVariants}
              >
                <div className="relative h-[180px] md:h-[250px] overflow-hidden">
                  <img src={achievement.image} alt={achievement.title} className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 pointer-events-none"></div>
                </div>
                <div className="p-5 md:p-6 lg:p-7 flex flex-col gap-2.5 md:gap-3 flex-1">
                  <span className="inline-block px-3.5 md:px-4 py-1.5 bg-[#00ff88]/10 border border-[#00ff88]/30 rounded-full text-[#10b981] text-[0.8rem] md:text-[0.85rem] font-semibold uppercase tracking-[1px] w-fit">{achievement.category}</span>
                  <h4 className="text-[1.1rem] md:text-[1.2rem] lg:text-[1.3rem] leading-[1.3] m-0 text-white font-bold font-heading">{achievement.title}</h4>
                  <p className="text-[0.9rem] md:text-[0.95rem] leading-[1.6] text-[#a0a0a0] m-0 flex-1">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const truncateText = (text, length = 120) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  };

  return (
    <>
      <section className="bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a] py-[50px] md:py-[100px]" id="products">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Products</span>
            </h2>
            <p className="text-[clamp(0.95rem,1.5vw,1.2rem)] text-[#a0a0a0] max-w-[600px] mx-auto mb-10 md:mb-[60px]">
              Innovative solutions designed for the future of energy
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 sm:gap-6 lg:gap-8 mt-[40px] md:mt-[60px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {productsData.map((product) => (
              <motion.div
                key={product.id}
                className="relative bg-[#111111] border border-[#222222] rounded-[16px] md:rounded-[20px] overflow-hidden transition-all duration-300 cursor-pointer group hover:border-[#10b981] hover:-translate-y-2.5"
                variants={cardVariants}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#0a0a0a] to-[#151515]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-110" />
                </div>
                <div className="p-5 md:p-6 lg:p-7 relative z-[2]">
                  <h3 className="text-[1.3rem] md:text-[1.4rem] lg:text-[1.6rem] mb-2.5 md:mb-3 text-white font-bold font-heading">{product.name}</h3>
                  <p className="text-[#a0a0a0] leading-[1.6] text-[0.9rem] md:text-[0.95rem]">{truncateText(product.description)}</p>
                  <button className="inline-block mt-4 py-2.5 px-5 bg-[#10b981] text-[#0a0a0a] border-none rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-[#066141] hover:text-white hover:translate-x-1">Read More</button>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,136,0.15)_0%,transparent_60%)] opacity-0 transition-opacity duration-[600ms] pointer-events-none z-[1] group-hover:opacity-100"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[1000] backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="relative bg-[#111111] border border-[#222222] rounded-[24px] max-w-[800px] w-full max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,255,136,0.2)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 md:top-5 md:right-5 bg-[#10b981] border-none rounded-full w-[36px] h-[36px] md:w-[44px] md:h-[44px] flex items-center justify-center cursor-pointer text-[#0a0a0a] text-[1.2rem] z-10 transition-all duration-200 hover:bg-[#059669] hover:scale-110"
                onClick={() => setSelectedProduct(null)}
              >
                <FaTimes />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8 p-6 md:p-8 lg:p-10">
                <div className="rounded-[16px] overflow-hidden border border-[#222222]">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h2 className="text-[1.5rem] md:text-[1.8rem] lg:text-[2rem] mb-4 md:mb-5 text-white font-bold font-heading">{selectedProduct.name}</h2>
                  <p className="text-[0.9rem] md:text-[0.95rem] lg:text-[1rem] leading-[1.7] md:leading-[1.8] text-[#a0a0a0]">{selectedProduct.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const CountUp = ({ end, suffix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return (
    <motion.span
      className="text-[3.5rem] font-[800] block mb-2 bg-clip-text text-transparent bg-gradient-to-br from-[#00ff88] to-[#00ffee]"
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
    >
      {count}{suffix}
    </motion.span>
  );
};

const FeaturedCard = ({ project }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);

    currentTarget.style.setProperty('--mouse-x', `${clientX - left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - top}px`);
  };

  return (
    <motion.div
      className="flex flex-col md:flex-row bg-white/5 backdrop-blur-[10px] border border-white/10 rounded-[32px] p-[32px] md:p-[48px] gap-[30px] md:gap-[40px] items-center text-center md:text-left relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-[#00ff88]/30 hover:shadow-[0_20px_40px_rgba(0,255,136,0.1)] group cursor-default"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(0,255,136,0.08),transparent_40%)] z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-[24px] right-1/2 translate-x-1/2 md:translate-x-0 md:top-[32px] md:right-[32px] bg-gradient-to-br from-[#00ff88] to-[#00ffee] text-black px-4 py-1.5 rounded-full text-[0.8rem] font-[700] uppercase tracking-[1px] z-10">Flagship Innovation</div>
      <div className="w-[100px] h-[100px] bg-[#00ff88]/10 border border-[#00ff88]/30 rounded-[24px] flex flex-shrink-0 items-center justify-center text-[#00ff88] text-[3rem] z-10 shadow-[0_0_20px_rgba(0,255,136,0.2)]">
        <FaRocket />
      </div>
      <div className="flex-1 z-10">
        <h3 className="text-[2.2rem] md:text-[3rem] font-[800] mb-3 text-white">{project.name}</h3>
        <p className="text-[1.25rem] text-[#a0a0a0] leading-[1.6]">{project.client}</p>
        <div className="mt-5 flex flex-wrap justify-center md:justify-start gap-[15px]">
          <span className="text-[0.9rem] text-[#00ff88] flex items-center gap-[5px]">
            <FaCheckCircle size={12} /> Active Deployment
          </span>
          <span className="text-[0.9rem] text-[#00ffee] flex items-center gap-[5px]">
            <FaCheckCircle size={12} /> 24/7 Monitoring
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const featuredProject = projectsData.find(p => p.featured);
  const otherProjects = projectsData.filter(p => !p.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="py-[100px] relative overflow-hidden bg-[#0a0a0a]" id="projects">
      <div className="absolute top-[10%] right-[-100px] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,255,136,0.05)_0%,transparent_70%)] z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-[-100px] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(0,255,238,0.05)_0%,transparent_70%)] z-0 pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative z-10">
        <motion.div
          className="text-center mb-[80px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[2.2rem] md:text-[3rem] font-[800] mb-[20px] bg-clip-text text-transparent bg-gradient-to-b from-[#fff] to-[#aaa]">
            Our <span className="bg-clip-text text-transparent bg-gradient-to-br from-[#00ff88] to-[#00ffee]">Impact</span>
          </h2>
          <p className="text-[1.25rem] text-[#a0a0a0] max-w-[600px] mx-auto">
            Pioneering solutions deployed at scale, driving real-world industrial transformation.
          </p>
        </motion.div>

        <div className="mb-[40px]">
          <FeaturedCard project={featuredProject} />
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group bg-white/[0.02] backdrop-blur-[8px] border border-white/5 rounded-[24px] p-[32px] relative transition-all duration-[400ms] ease-out hover:-translate-y-2.5 hover:bg-white/[0.04] hover:border-[#00ff88]/30 overflow-hidden"
              variants={itemVariants}
            >
              <div className="absolute top-[32px] right-[32px] text-[0.9rem] font-[700] text-[#00ff88]/40 font-heading">{project.id}</div>
              <div className="w-[48px] h-[48px] bg-white/5 rounded-[12px] flex items-center justify-center text-[#00ff88] text-[1.25rem] mb-[24px]">
                {index % 4 === 0 ? <FaGlobe /> : index % 4 === 1 ? <FaBuilding /> : index % 4 === 2 ? <FaMicrochip /> : <FaCogs />}
              </div>
              <div className="relative z-10">
                <h3 className="text-[1.25rem] font-[700] text-white mb-2">{project.name}</h3>
                <p className="text-[0.95rem] text-[#a0a0a0] leading-[1.5]">{project.client}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-[100px] grid grid-cols-1 md:grid-cols-3 gap-[32px] p-[40px_20px] md:p-[60px] bg-[#00ff88]/[0.02] border border-[#00ff88]/10 rounded-[40px] backdrop-blur-[10px]"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center">
            <CountUp end={100} suffix="+" />
            <p className="text-[1.1rem] text-[#a0a0a0] m-0 uppercase tracking-[2px] font-[600]">Deployments</p>
          </div>
          <div className="text-center">
            <CountUp end={50} suffix="+" />
            <p className="text-[1.1rem] text-[#a0a0a0] m-0 uppercase tracking-[2px] font-[600]">Partners</p>
          </div>
          <div className="text-center">
            <CountUp end={99.9} suffix="%" />
            <p className="text-[1.1rem] text-[#a0a0a0] m-0 uppercase tracking-[2px] font-[600]">Uptime</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px] bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" id="testimonials">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent rounded-full blur-[140px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative z-10">
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[3rem] sm:text-[3.5rem] md:text-[4.5rem] mb-6 font-bold tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 via-emerald-300 to-teal-400">Wall of Love</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 max-w-[700px] mx-auto font-light">
            What our clients say about working with us
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonialsData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-300 overflow-hidden group hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(16,185,129,0.15)] flex flex-col"
              variants={cardVariants}
              whileHover={{ y: -12 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/5 transition-all duration-500 pointer-events-none" />
              
              <div className="flex gap-1.5 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-emerald-400 text-lg drop-shadow-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-8 flex-1 relative z-10">
                <p className="text-base md:text-lg leading-relaxed text-zinc-200 italic font-light">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-white/0 via-white/10 to-white/0 my-6 relative z-10" />

              {/* Author Info */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-500/40 group-hover:border-emerald-500/80 transition-all duration-300 flex-shrink-0">
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-base font-semibold text-white mb-1">{testimonial.name}</h4>
                  <p className="text-sm text-emerald-400 font-medium mb-0.5">{testimonial.position}</p>
                  <p className="text-xs text-zinc-500">{testimonial.company}</p>
                </div>
              </div>

              {/* Date */}
              <p className="text-xs text-zinc-600 mt-6 pt-4 border-t border-white/5 relative z-10">{testimonial.date}</p>

              {/* Animated Background Overlay */}
              <div className="absolute -top-1/2 -right-1/4 w-1/2 h-full bg-gradient-to-l from-emerald-500/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      content: 'Gurugram, NCR, India'
    },
    {
      icon: <FaPhoneAlt />,
      title: 'Phone',
      content: '+91-82000-55645',
      link: 'tel:+918200055645'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      content: 'contact@rym-grenergy.com',
      link: 'mailto:contact@rym-grenergy.com'
    }
  ];

  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px] bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" id="contact">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-emerald-500/8 to-transparent rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative z-10">
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl mb-6 font-bold tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-teal-400">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 max-w-[700px] mx-auto font-light">
            Begin your journey with RYM. Connect with our team and let's build the future of sustainable energy together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-[60px] items-start">
          <motion.div
            className="flex flex-row lg:flex-col gap-6 lg:sticky lg:top-[100px] overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="p-8 lg:p-10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 rounded-2xl text-center min-w-[220px] md:min-w-[280px] lg:min-w-0 transition-all duration-300 hover:border-emerald-500/50 hover:bg-emerald-500/5 backdrop-blur-sm overflow-hidden relative group min-h-max"
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/5 transition-all duration-500 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 border border-emerald-500/40 rounded-full text-emerald-400 text-2xl lg:text-3xl mx-auto mb-6 group-hover:from-emerald-500/30 group-hover:to-emerald-500/20 group-hover:border-emerald-500/60 transition-all duration-300">
                    {info.icon}
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-white mb-4">{info.title}</h4>
                  {info.link ? (
                    <a href={info.link} className="text-base text-zinc-300 hover:text-emerald-400 transition-colors duration-200 font-medium break-all">
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-base text-zinc-300 m-0">{info.content}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-3xl p-8 sm:p-10 lg:p-14 relative overflow-hidden backdrop-blur-sm group"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Premium top accent line */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500" />
            
            {/* Hover background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/3 transition-all duration-500 pointer-events-none rounded-3xl" />
            
            <form className="relative z-10 block" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                <div className="flex flex-col gap-3">
                  <label htmlFor="name" className="text-sm font-semibold text-white uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white text-base font-light placeholder-zinc-500 transition-all duration-300 outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="email" className="text-sm font-semibold text-white uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white text-base font-light placeholder-zinc-500 transition-all duration-300 outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                <div className="flex flex-col gap-3">
                  <label htmlFor="phone" className="text-sm font-semibold text-white uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 12345 67890"
                    className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white text-base font-light placeholder-zinc-500 transition-all duration-300 outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="company" className="text-sm font-semibold text-white uppercase tracking-wider">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white text-base font-light placeholder-zinc-500 transition-all duration-300 outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 mb-8">
                <label htmlFor="message" className="text-sm font-semibold text-white uppercase tracking-wider">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="resize-none px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white text-base font-light placeholder-zinc-500 transition-all duration-300 outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="w-full flex justify-center items-center gap-3 px-8 py-4 text-base font-bold uppercase tracking-wide rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border border-emerald-400/50 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:border-emerald-400/80 transition-all duration-300 relative overflow-hidden group"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <FaPaperPlane className="relative z-10 text-sm" />
              </motion.button>

              <p className="mt-6 text-xs text-zinc-500 text-center leading-relaxed">
                By clicking "Send Message" you are agreeing to our Privacy Policy and are allowing us (RYM Grenergy) and our service partners to get in touch with you.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Homepage = () => {
  return (
    <div>
        <Hero/>
        <About/>
        <Features/>
        <Achievements/>
        <Products/>
        <Projects/>
        <Testimonials/>
        <Contact/>
    </div>
  )
}

export default Homepage
