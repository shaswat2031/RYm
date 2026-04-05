import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { projectsData } from '../data/data';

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
            className="text-5xl md:text-6xl lg:text-7xl font-black block mb-2 text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-teal-200"
            onViewportEnter={() => setIsInView(true)}
        >
            {count}{suffix}
        </motion.span>
    );
};

const Projects = () => {
    const navigate = useNavigate();
    const featuredProject = projectsData.find(p => p.featured);
    const otherProjects = projectsData.filter(p => !p.featured);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const listContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const listItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
    };

    return (
        <section className="py-24 md:py-32 relative bg-[#050505]" id="projects">
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-emerald-500/[0.02] blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/[0.02] blur-[150px] rounded-full pointer-events-none" />

            <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
                <motion.div
                    className="mb-16 md:mb-24"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-widest uppercase"
                    >
                        Our Impact
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight leading-tight">
                        Pioneering solutions deployed at scale, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 block mt-2">driving real-world industrial transformation.</span>
                    </h2>
                </motion.div>

                {/* Featured Project (Non-Card Layout) */}
                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div
                        onClick={() => navigate('/projects')}
                        className="w-full border-t border-b border-white/[0.1] py-12 md:py-16 relative group cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative z-10">
                            <div>
                                <div className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    Flagship Innovation
                                </div>
                                <h3 className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter text-white mb-4 group-hover:text-emerald-400 transition-colors duration-500">
                                    {featuredProject.name}
                                </h3>
                                <p className="text-xl md:text-2xl text-zinc-400 font-light">
                                    {featuredProject.client}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-6 lg:items-center">
                                <div className="bg-white/[0.03] border border-white/[0.05] px-6 py-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                        <FaCheckCircle />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium text-sm">Active Deployment</div>
                                        <div className="text-zinc-500 text-xs">Verified</div>
                                    </div>
                                </div>
                                <div className="bg-white/[0.03] border border-white/[0.05] px-6 py-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                        <FaCheckCircle />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium text-sm">24/7 Monitoring</div>
                                        <div className="text-zinc-500 text-xs">Live Status</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* List Layout for Other Projects */}
                <motion.div
                    variants={listContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex flex-col"
                >
                    {otherProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={listItemVariants}
                            onClick={() => navigate('/projects')}
                            className="group border-b border-white/[0.05] cursor-pointer last:border-b-0 py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative transition-colors duration-500 hover:bg-emerald-500/[0.02]"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Animated Left Border on Hover */}
                            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-500 scale-y-0 origin-bottom group-hover:scale-y-100 group-hover:origin-top transition-transform duration-500" />

                            <div className="flex items-center gap-8 md:gap-12 pl-0 md:pl-6">
                                <span className="text-2xl md:text-3xl text-zinc-600 font-black tracking-wider transition-colors duration-300 group-hover:text-emerald-500/50">
                                    {project.id}
                                </span>
                                <div>
                                    <h3 className="text-2xl md:text-4xl text-white font-bold mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                                        {project.name}
                                    </h3>
                                    <p className="text-zinc-400 font-light text-sm md:text-base">
                                        {project.client}
                                    </p>
                                </div>
                            </div>

                            <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full border border-white/10 group-hover:bg-emerald-500 group-hover:border-emerald-500 transition-all duration-300 mr-4">
                                <FaArrowRight className="text-zinc-500 group-hover:text-black group-hover:-rotate-45 transition-all duration-300" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-white/[0.05]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex flex-col items-start md:items-center">
                        <CountUp end={100} suffix="+" />
                        <p className="text-sm text-zinc-500 uppercase tracking-widest font-semibold mt-2">Deployments</p>
                    </div>
                    <div className="flex flex-col items-start md:items-center">
                        <CountUp end={50} suffix="+" />
                        <p className="text-sm text-zinc-500 uppercase tracking-widest font-semibold mt-2">Partners</p>
                    </div>
                    <div className="flex flex-col items-start md:items-center">
                        <CountUp end={99.9} suffix="%" />
                        <p className="text-sm text-zinc-500 uppercase tracking-widest font-semibold mt-2">Uptime</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
