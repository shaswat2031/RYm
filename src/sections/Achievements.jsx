import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { achievementsData } from '../data/data';

const Achievements = () => {
    const navigate = useNavigate();
    // Track the currently hovered item index (defaults to the first item)
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="relative py-28 md:py-40 bg-[#050505] overflow-hidden" id="achievements">
            {/* Dark Cinematic Backglow */}
            <div className="absolute top-40 right-[-10%] w-[600px] h-[600px] bg-emerald-500/[0.04] blur-[150px] pointer-events-none rounded-full" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-500/[0.03] blur-[150px] pointer-events-none rounded-full" />

            <div className="container mx-auto px-6 lg:px-12 max-w-[1400px] relative z-10">
                
                {/* Minimalist Top Header */}
                <div className="mb-20 md:mb-32">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-6 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-[0.25em] uppercase"
                    >
                        Pioneering Excellence
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-[5.5rem] font-black text-white tracking-tighter leading-[1.05] max-w-5xl"
                    >
                        A Journey of <br className="hidden md:block"/> 
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-400 to-zinc-700 italic font-serif opacity-80 pl-2 md:pl-0">Stellar</span> 
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 ml-3">Success.</span>
                    </motion.h2>
                </div>

                {/* Premium Split Layout - Sticky Viewer vs Interactive List */}
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
                    
                    {/* LEFT COLUMN: Sticky Media Canvas (Desktop Only) */}
                    <div className="hidden lg:block lg:w-[45%] relative">
                        <div className="sticky top-40 w-full aspect-[4/5] xl:aspect-square rounded-[40px] overflow-hidden bg-[#111] shadow-[0_40px_100px_rgba(0,0,0,0.8),inset_0_0_2px_rgba(255,255,255,0.1)] relative group">
                            
                            {/* Dynamic Crossfade Image Area */}
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndex}
                                    src={achievementsData[activeIndex].image}
                                    alt="Achievement Highlight"
                                    initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute inset-0 w-full h-full object-cover mix-blend-lighten"
                                />
                            </AnimatePresence>
                            
                            {/* Inner Vignette / Dark Fade */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent opacity-90 pointer-events-none" />
                            
                            {/* Media HUD Overlay */}
                            <div className="absolute bottom-10 left-10 right-10">
                                <motion.div 
                                    className="flex items-center gap-4 border border-white/10 bg-black/60 backdrop-blur-2xl px-6 py-4 rounded-full w-fit shadow-2xl"
                                    key={`hud-${activeIndex}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                >
                                    <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                    <span className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">
                                        {achievementsData[activeIndex].category}
                                    </span>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Interactive Typography List */}
                    <div className="w-full lg:w-[55%] flex flex-col justify-center lg:py-20 lg:min-h-screen">
                        {achievementsData.map((item, index) => {
                            const isActive = activeIndex === index;
                            
                            return (
                                <motion.div
                                    key={item.id}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    className={`relative py-6 md:py-8 border-t border-white/[0.05] cursor-pointer transition-all duration-[600ms] ease-out ${
                                        isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    {/* Emerald Spring Tracer (Indicator) */}
                                    {isActive && (
                                        <motion.div 
                                            layoutId="activeTracer"
                                            className="absolute left-[-15px] lg:left-[-40px] top-[20%] bottom-[20%] w-[3px] bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] hidden lg:block"
                                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                        />
                                    )}

                                    {/* Mobile Media Area (Since sticky is hidden on smaller screens) */}
                                    <div className={`block lg:hidden mb-8 h-[250px] w-full rounded-3xl overflow-hidden relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                        isActive ? 'scale-100 opacity-100 mb-8 max-h-[300px]' : 'scale-95 opacity-0 max-h-0 mb-0 pointer-events-none'
                                    }`}>
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80" />
                                        <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold tracking-widest uppercase">
                                            {item.category}
                                        </div>
                                    </div>

                                    {/* Core Text Block */}
                                    <div className="pr-12 md:pr-16 relative z-10 w-full group">
                                        <h3 className={`text-xl md:text-[1.75rem] font-black mb-2 tracking-tight transition-colors duration-500 leading-[1.2] ${
                                            isActive ? 'text-white' : 'text-zinc-300'
                                        }`}>
                                            {item.title}
                                        </h3>
                                        <p className="text-zinc-400 font-light text-sm md:text-[15px] leading-relaxed max-w-xl">
                                            {item.description}
                                        </p>
                                    </div>

                                    {/* Minimalist Floating Right Arrow */}
                                    <div className="absolute right-0 top-[20%] md:top-1/2 md:-translate-y-1/2">
                                        <div className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all duration-700 ${
                                            isActive 
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rotate-45 scale-110' 
                                            : 'text-zinc-700 translate-x-[-10px]'
                                        }`}>
                                            <FiArrowUpRight className={`text-lg md:text-xl transition-transform duration-500`} />
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                        {/* Terminal Border Constraint */}
                        <div className="border-t border-white/[0.05]" />
                    </div>
                </div>

                {/* Unconventional Full-Width Action Banner */}
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    // bg-emerald-500 replaced with dark gradient, heavily stylized action strip
                    className="mt-32 md:mt-48 rounded-[32px] md:rounded-full bg-gradient-to-r from-[#111] via-[#1a1a1a] to-[#0a0a0a] border border-white/5 p-2 md:p-3 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden"
                >
                    <div className="pl-6 md:pl-10 py-6 md:py-0 w-full md:w-auto relative z-10 text-center md:text-left">
                        <p className="text-white font-bold text-xl md:text-3xl tracking-tight">
                            Ready to see all our milestones?
                        </p>
                    </div>
                    
                    <button
                        onClick={() => navigate('/achievements')}
                        className="relative z-10 group flex items-center justify-center gap-4 px-10 py-6 md:py-8 rounded-[24px] md:rounded-full bg-emerald-500 text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-400 transition-colors duration-300 w-full md:w-auto min-w-[280px]"
                    >
                        <span>View Achievements Box</span>
                        <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                            <FiArrowUpRight className="text-lg" />
                        </div>
                    </button>
                    
                    {/* Subtle line sweeping animation in background of banner */}
                    <div className="absolute top-0 left-[-100%] w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent !animate-[shimmer_5s_infinite]" />
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
