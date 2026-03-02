import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaCogs, FaProjectDiagram, FaGlobeEurope, FaMicrochip } from 'react-icons/fa';
import aboutImage from '../assets/images/Section_Image.jpeg';

const About = () => {
  const features = [
    {
      icon: <FaLeaf className="text-emerald-400" />,
      title: 'Sustainable Solutions',
      description: 'Eco-friendly battery systems and renewable technologies that reduce environmental impact.',
      accent: 'from-emerald-500/20 to-teal-500/0'
    },
    {
      icon: <FaBolt className="text-yellow-400" />,
      title: 'AI-Powered Innovation',
      description: 'Intelligent inverters and automation devices optimized for maximum efficiency.',
      accent: 'from-yellow-500/20 to-orange-500/0'
    },
    {
      icon: <FaMicrochip className="text-blue-400" />,
      title: 'Smart Integration',
      description: 'IoT automation and smart grid integration for seamless energy management.',
      accent: 'from-blue-500/20 to-indigo-500/0'
    }
  ];

  const stats = [
    { label: 'Innovation Focus', value: 'Solid-State Tech', icon: <FaCogs /> },
    { label: 'Global Standard', value: 'Smart Grid Ready', icon: <FaGlobeEurope /> },
    { label: 'Future-Proof', value: 'EV Infrastructure', icon: <FaProjectDiagram /> }
  ];

  return (
    <section className="relative py-20 md:py-32 lg:py-48 xl:py-56 overflow-hidden bg-[#050505]" id="about">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-5xl mx-auto mb-16 md:mb-24 lg:mb-32 xl:mb-40">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 md:w-12 bg-emerald-500" />
            <span className="text-emerald-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-bold">
              Engineering the Future
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 md:mb-8 lg:mb-10 xl:mb-12 tracking-tight leading-[1.1]"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">RYM Grenergy</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-400 font-light leading-relaxed max-w-4xl"
          >
            Leading the future of sustainable energy solutions through architectural innovation and intelligent systems.
          </motion.p>
        </div>

        {/* Operations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 xl:gap-32 items-center mb-20 md:mb-32 lg:mb-40 xl:mb-48">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group order-2 lg:order-1"
          >
            <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 ring-1 ring-white/5 shadow-2xl aspect-[4/3] md:aspect-[3/2]">
              <img
                src={aboutImage}
                alt="Tactical Energy Operations"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Tactical Energy Operations Label */}
              <div className="absolute top-6 left-6 right-6">
                <div className="bg-black/60 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl">
                  <span className="text-emerald-400 font-bold text-sm tracking-widest uppercase">
                    Tactical Energy Operations
                  </span>
                </div>
              </div>

              {/* Floating Stat Overlay */}
              <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 grid grid-cols-3 gap-3 md:gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-black/50 backdrop-blur-md border border-white/20 p-3 md:p-4 rounded-xl md:rounded-2xl text-center group-hover:bg-black/60 transition-all duration-300">
                    <div className="text-emerald-400 text-base md:text-lg mb-2 flex justify-center">{stat.icon}</div>
                    <div className="text-[10px] md:text-xs text-zinc-300 uppercase tracking-wider leading-tight font-medium">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 px-0 lg:px-4 xl:px-8"
          >
            <span className="text-emerald-400 font-mono text-xs md:text-sm mb-4 md:mb-6 block tracking-widest uppercase font-bold">
              // RYM Grenergy Operations
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 md:mb-8 lg:mb-10 leading-[1.2] tracking-tight">
              Innovative Tech Company Specializing in Sustainable Energy
            </h3>

            <div className="space-y-4 md:space-y-6 text-zinc-400 text-sm md:text-base lg:text-lg leading-relaxed font-light mb-8 md:mb-10 lg:mb-12">
              <p className="leading-loose">
                RYM Grenergy is an innovative tech company specialising in sustainable energy solutions, smart automation, and renewable technologies. We develop <span className="text-white font-medium">eco-friendly battery systems</span>, AI-powered inverters, and IoT automation devices to optimize energy efficiency and reduce environmental impact.
              </p>
              <p className="leading-loose">
                RYM is actively working on <span className="text-emerald-400 font-medium">solid-state battery technology</span>, smart grid integration, and EV testbeds, collaborating with industry leaders to drive the future of green energy and smart infrastructure.
              </p>
            </div>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-6 md:px-8 py-3 md:py-4 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 font-bold hover:bg-emerald-500/15 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 flex items-center gap-3 active:scale-95 text-sm md:text-base"
            >
              Learn More About Operations
              <FaBolt className="text-xs group-hover:rotate-12 transition-transform duration-300" />
            </button>
          </motion.div>
        </div>

        {/* Features Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-16 md:mb-24 lg:mb-32 xl:mb-40" />

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative group h-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
                <div className="relative h-full min-h-[280px] md:min-h-[320px] p-6 md:p-8 lg:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-emerald-500/30 hover:bg-white/[0.05] transition-all duration-500 flex flex-col items-start gap-4 md:gap-6 group-hover:-translate-y-1">
                  <div className="w-14 md:w-16 h-14 md:h-16 rounded-2xl bg-gradient-to-br from-black/60 to-black/40 border border-white/20 flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 group-hover:border-emerald-500/50 group-hover:from-emerald-500/20 group-hover:to-emerald-500/5 transition-all duration-500 shadow-xl">
                    {feature.icon}
                  </div>

                  <div className="flex-grow">
                    <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight mb-3 md:mb-4">
                      {feature.title}
                    </h4>

                    <p className="text-zinc-500 text-sm md:text-base leading-relaxed group-hover:text-zinc-300 transition-colors">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-4 overflow-hidden w-full">
                    <div className="h-1 w-0 bg-gradient-to-r from-emerald-500 to-teal-400 group-hover:w-full transition-all duration-700 ease-out rounded-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
