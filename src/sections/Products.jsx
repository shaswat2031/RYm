import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCheckCircle, FaRocket, FaGlobe, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { productsData } from '../data/data';

const Products = () => {
    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const homeProducts = productsData.slice(0, 3);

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

    const truncateText = (text, length = 120) => {
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    };

    return (
        <>
            <section className="relative overflow-hidden py-24 md:py-32 bg-[#050505]" id="products">
                {/* Ambient glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

                <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
                    <motion.div
                        className="text-center mb-16 md:mb-24"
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
                            Our Portfolio
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-bold tracking-tight text-white leading-tight">
                            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">Products</span>
                        </h2>
                        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light tracking-wide leading-relaxed">
                            Innovative solutions designed for the future of energy
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {homeProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                variants={cardVariants}
                                className="group relative flex flex-col h-full bg-[#0a0f0d]/50 backdrop-blur-sm border border-white/[0.08] rounded-[24px] overflow-hidden transition-all duration-500 hover:border-emerald-500/30 hover:shadow-[0_0_40px_rgba(16,185,129,0.08)] hover:-translate-y-1"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none transition-colors duration-500 group-hover:from-emerald-500/[0.05]" />
                                
                                <div className="relative h-[220px] md:h-[260px] overflow-hidden bg-zinc-900/50 border-b border-white/[0.05] p-6 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <img 
                                        src={product.image} 
                                        alt={product.name} 
                                        className="w-full h-full object-contain relative z-10 transition-transform duration-700 ease-out group-hover:scale-105" 
                                    />
                                </div>
                                
                                <div className="p-8 lg:p-10 flex flex-col flex-1 relative z-10">
                                    <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight group-hover:text-emerald-400 transition-colors duration-300">
                                        {product.name}
                                    </h3>
                                    <p className="text-[0.95rem] md:text-base text-zinc-400 leading-relaxed font-light flex-1 mb-8 group-hover:text-zinc-300 transition-colors duration-300">
                                        {truncateText(product.description)}
                                    </p>
                                    
                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="group/btn relative w-full flex items-center justify-center gap-2 py-4 mt-auto rounded-xl bg-white/[0.02] border border-white/[0.05] text-white font-medium tracking-wide transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                                    >
                                        <span className="text-sm uppercase tracking-[1px] font-bold">View Details</span>
                                        <FaArrowRight className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="mt-16 md:mt-24 flex justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                    >
                        <button
                            onClick={() => navigate('/products')}
                            className="group flex w-[200px] h-[55px] bg-zinc-900 rounded-[40px] shadow-[0_5px_15px_rgba(16,185,129,0.15)] justify-between items-center border border-zinc-800 hover:border-emerald-500/50 hover:shadow-[0_10px_25px_rgba(16,185,129,0.3)] transition-all duration-300 pl-6 pr-1.5"
                        >
                            <span className="flex-1 h-full flex items-center justify-center text-white text-[0.85rem] font-bold tracking-[1.5px] uppercase">
                                Explore More
                            </span>
                            <span className="w-[45px] h-[45px] bg-emerald-500 flex items-center justify-center rounded-full border-[3px] border-zinc-900 group-hover:bg-emerald-400 transition-colors">
                                <FaArrowRight className="text-black text-sm transform group-hover:translate-x-0.5 transition-transform" />
                            </span>
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Product Detail Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                            onClick={() => setSelectedProduct(null)}
                        />

                        <motion.div
                            className="relative w-full max-w-6xl max-h-[90vh] bg-[#0c1612]/95 backdrop-blur-3xl border border-white/[0.08] rounded-[24px] lg:rounded-[32px] overflow-hidden flex flex-col shadow-[0_0_100px_rgba(16,185,129,0.15)]"
                            initial={{ scale: 0.95, y: 30, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.95, y: 20, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        >
                            {/* Close Button */}
                            <button
                                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 border border-white/10 text-zinc-400 hover:bg-emerald-500 hover:border-emerald-500 hover:text-black transition-all duration-300 backdrop-blur-md"
                                onClick={() => setSelectedProduct(null)}
                            >
                                <FaTimes className="text-lg" />
                            </button>

                            <div className="flex-1 overflow-y-auto scrollbar-hide grid grid-cols-1 lg:grid-cols-2">
                                {/* Image Section */}
                                <div className="relative min-h-[300px] lg:min-h-full bg-zinc-950 flex items-center justify-center p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/[0.05]">
                                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
                                    <img 
                                        src={selectedProduct.image} 
                                        alt={selectedProduct.name} 
                                        className="w-full h-full max-h-[300px] lg:max-h-[500px] object-contain drop-shadow-2xl relative z-10" 
                                    />
                                </div>

                                {/* Content Section */}
                                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
                                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/[0.03] blur-[100px] rounded-full pointer-events-none" />
                                    
                                    <div className="relative z-10">
                                        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                                            Innovation
                                        </div>
                                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 tracking-tight font-heading">
                                            {selectedProduct.name}
                                        </h2>

                                        <div className="relative border-l border-emerald-500/50 pl-6 mb-12">
                                            <p className="text-base md:text-lg text-zinc-300 font-light leading-relaxed">
                                                {selectedProduct.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                                            {[
                                                { icon: <FaCheckCircle />, title: 'Reliable', desc: 'Certified quality' },
                                                { icon: <FaRocket />, title: 'Fast', desc: 'High performance' },
                                                { icon: <FaGlobe />, title: 'Global', desc: 'Enterprise deployment' }
                                            ].map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-4 bg-white/[0.02] border border-white/[0.05] p-4 rounded-2xl group transition-colors hover:bg-emerald-500/[0.02] hover:border-emerald-500/20">
                                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-zinc-900 border border-white/5 text-emerald-400 text-xl shadow-inner group-hover:scale-110 transition-transform">
                                                        {item.icon}
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-medium text-sm">{item.title}</div>
                                                        <div className="text-zinc-500 text-xs">{item.desc}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <button
                                            className="w-full group relative flex items-center justify-center gap-3 py-5 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-[0.98]"
                                            onClick={() => setSelectedProduct(null)}
                                        >
                                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <span className="relative z-10 text-black font-bold uppercase tracking-[1.5px] text-sm">
                                                Close Details
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Products;
