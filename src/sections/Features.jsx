import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
    const features = [
        {
            id: 1,
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
                    <path d="M17 8C17 5.24 14.76 3 12 3C9.24 3 7 5.24 7 8C7 10.76 9.24 13 12 13C14.76 13 17 10.76 17 8ZM12 11C10.35 11 9 9.65 9 8C9 6.35 10.35 5 12 5C13.65 5 15 6.35 15 8C15 9.65 13.65 11 12 11ZM21 16C21 13.24 18.76 11 16 11C13.24 11 11 13.24 11 16C11 18.76 13.24 21 16 21C18.76 21 21 18.76 21 16ZM16 19C14.35 19 13 17.65 13 16C13 14.35 14.35 13 16 13C17.65 13 19 14.35 19 16C19 17.65 17.65 19 16 19ZM8 16C8 13.24 5.76 11 3 11C0.24 11 -2 13.24 -2 16C-2 18.76 0.24 21 3 21C5.76 21 8 18.76 8 16ZM3 19C1.35 19 0 17.65 0 16C0 14.35 1.35 13 3 13C4.65 13 6 14.35 6 16C6 17.65 4.65 19 3 19Z"/>
                </svg>
            ),
            title: 'Deep Solutions',
            description: 'Eco-friendly battery systems and renewable technologies that reduce environmental impact.'
        },
        {
            id: 2,
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
                    <path d="M13 2.05v9.95h5l-9 10v-9.95H4l9-10z" />
                </svg>
            ),
            title: 'AI-Powered Innovation',
            description: 'Intelligent inverters and automation devices optimized for maximum efficiency.'
        },
        {
            id: 3,
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
                    <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zm2 19a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1h4v1z" />
                </svg>
            ),
            title: 'Smart Integration',
            description: 'IoT automation and smart grid integration for seamless energy management.'
        }
    ];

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
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative overflow-hidden py-24 md:py-32 bg-[#050505]" id="features">
            {/* Ambient Lighting FX */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[800px] h-[500px] bg-emerald-500/[0.03] blur-[100px] pointer-events-none rounded-[100%]" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />

            <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-20 md:mb-28"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="inline-block mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-widest uppercase"
                    >
                      Our Capabilities
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-bold tracking-tight text-white leading-tight">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">Core Solutions</span>
                    </h2>
                    <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light tracking-wide leading-relaxed">
                        Delivering breakthrough technologies for a radically sustainable future.
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            variants={cardVariants}
                            className="group relative h-full"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[24px] pointer-events-none transition-colors duration-500 group-hover:from-emerald-500/[0.05]" />
                            
                            <div className="relative h-full bg-[#0a0f0d]/50 backdrop-blur-sm border border-white/[0.08] rounded-[24px] p-8 lg:p-10 flex flex-col items-start transition-all duration-500 hover:border-emerald-500/30 hover:bg-[#0c1612]/80 hover:shadow-[0_0_40px_rgba(16,185,129,0.08)]">
                                {/* Icon Container */}
                                <div className="relative mb-8 flex-shrink-0">
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-[14px] bg-zinc-900 border border-zinc-800 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#0d1c16] group-hover:border-emerald-500/40 relative z-10 shadow-lg">
                                        {feature.icon}
                                    </div>
                                    <div className="absolute inset-0 bg-emerald-500/20 blur-[20px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight group-hover:text-emerald-400 transition-colors duration-300">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[0.95rem] md:text-base text-zinc-400 leading-relaxed font-light flex-grow group-hover:text-zinc-300 transition-colors duration-300">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom Separator Line */}
                <motion.div
                    className="mt-28 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
            </div>
        </section>
    );
};

export default Features;
