import React from 'react';
import { motion } from 'framer-motion';
import { testimonialsData } from '../data/data';

const Testimonials = () => {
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

export default Testimonials;
