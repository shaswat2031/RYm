import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaLeaf, FaBolt, FaMicrochip, FaCogs, FaGlobeEurope, FaProjectDiagram } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import aboutImage from '../assets/images/Section_Image.jpeg';

const About = () => {
    const navigate = useNavigate();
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

    return (
        <section className="relative pt-8 pb-20 md:pt-12 md:pb-28 lg:pt-16 lg:pb-36 overflow-hidden bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" id="about">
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
                <div className="max-w-5xl mx-auto mb-14 md:mb-20 lg:mb-24">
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
                            onClick={() => navigate('/contact')}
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
                                        className={`absolute top-0 left-0 h-1 bg-gradient-to-r ${index === 0 ? 'from-emerald-400 to-teal-400' :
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
                                        <span className={`${index === 0 ? 'text-emerald-400' :
                                                index === 1 ? 'text-yellow-400' :
                                                    'text-blue-400'
                                            }`}>
                                            {feature.icon}
                                        </span>
                                        <motion.div
                                            className={`absolute inset-0 rounded-2xl opacity-20 ${feature.bgColor}`}
                                            animate={{
                                                boxShadow: [
                                                    `0 0 20px ${index === 0 ? 'rgba(16,185,129,0)' :
                                                        index === 1 ? 'rgba(250,204,21,0)' :
                                                            'rgba(59,130,246,0)'
                                                    }`,
                                                    `0 0 30px ${index === 0 ? 'rgba(16,185,129,0.4)' :
                                                        index === 1 ? 'rgba(250,204,21,0.4)' :
                                                            'rgba(59,130,246,0.4)'
                                                    }`,
                                                    `0 0 20px ${index === 0 ? 'rgba(16,185,129,0)' :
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
                                        <h4 className={`text-xl md:text-2xl font-bold text-white group-hover:${index === 0 ? 'text-emerald-400' :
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
                                        <div className={`h-1 w-full bg-gradient-to-r ${index === 0 ? 'from-emerald-400 to-teal-400' :
                                                index === 1 ? 'from-yellow-400 to-orange-400' :
                                                    'from-blue-400 to-indigo-400'
                                            } opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full`} />
                                    </motion.div>

                                    {/* Hover Corner Indicator */}
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <FaArrowRight className={`text-lg ${index === 0 ? 'text-emerald-400' :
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

export default About;
