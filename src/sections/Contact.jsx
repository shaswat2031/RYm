import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
    const { isDark } = useTheme();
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
        <section className="relative overflow-hidden py-8 md:py-16 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" id="contact">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-emerald-500/8 to-transparent rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative z-10">
                <motion.div
                    className="text-center mb-8 md:mb-12"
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

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`mb-8 md:mb-10 relative overflow-hidden rounded-2xl border backdrop-blur-sm ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-emerald-500/20 bg-black/50'}`}
                >
                    <iframe
                        title="RYM Grenergy Location"
                        src="https://maps.google.com/maps?q=Gurugram%20NCR%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        className="w-full h-64 md:h-80 lg:h-96"
                        style={{ filter: isDark ? 'grayscale(0.48) saturate(0.72) brightness(0.68) contrast(1.1)' : 'grayscale(0.25) saturate(0.85) brightness(0.82) contrast(1.05)' }}
                        loading="lazy"
                    />
                    <div className={`pointer-events-none absolute inset-0 ${isDark ? 'bg-emerald-500/18 mix-blend-multiply' : 'bg-emerald-500/14 mix-blend-multiply'}`} />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12 items-start">
                    <motion.div
                        className="flex flex-row lg:flex-col gap-4 lg:sticky lg:top-[100px] overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                className="p-6 lg:p-8 bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 rounded-2xl text-center min-w-[220px] md:min-w-[280px] lg:min-w-0 transition-all duration-300 hover:border-emerald-500/50 hover:bg-emerald-500/5 backdrop-blur-sm overflow-hidden relative group min-h-max"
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
                        className="bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-sm group"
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
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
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

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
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

                            <div className="flex flex-col gap-3 mb-6">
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

export default Contact;
