import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/images/Tranform_Your_Energy_Systems_for_Tomorrows_Demands.jpeg';

const Hero = () => {
    const navigate = useNavigate();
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
                                onClick={() => navigate('/contact')}
                                style={{ padding: '1.3rem 2.8rem', fontSize: '1.05rem' }}
                                className="group relative flex items-center justify-center gap-3 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.6)]"
                            >
                                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                                <span className="relative z-10">Get Started</span>
                                <FaArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                            </button>

                            <button
                                onClick={() => navigate('/about')}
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
