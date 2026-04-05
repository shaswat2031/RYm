import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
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

        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            setFormData({
                name: '',
                email: '',
                phone: '',
                message: ''
            });
            setIsSubmitting(false);
        }, 1500);
    };

    const contactInfo = [
        {
            icon: <FaMapMarkerAlt />,
            title: 'Location',
            content: 'RYM Grenergy, L105, Baluda Rd, PRECORE CITY, Gurugram, Sohna Rural, Haryana 122103'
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
        <section className="relative overflow-hidden py-24 md:py-32 bg-[#050505]" id="contact">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 lg:px-12 max-w-7xl relative z-10">
                <motion.div
                    className="text-center mb-20 md:mb-24"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-widest uppercase"
                    >
                        Get In Touch
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading tracking-tight">
                        Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Us</span>
                    </h2>
                </motion.div>

                {/* Optional Top Map Row (Re-styled for matching exact premium theme) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="mb-16 md:mb-24 relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm"
                >
                    <iframe
                        title="RYM Grenergy Location"
                        src="https://maps.google.com/maps?q=RYM%20Grenergy%2C%20L105%2C%20Baluda%20Rd%2C%20PRECORE%20CITY%2C%20Gurugram%2C%20Sohna%20Rural%2C%20Haryana%20122103&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        className="w-full h-80 md:h-96"
                        style={{ filter: 'grayscale(0.6) saturate(0.8) brightness(0.6) contrast(1.1)' }}
                        loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-emerald-500/10 mix-blend-multiply" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    {/* Left Column: Contact Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col h-full justify-between"
                    >
                        <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed mb-12">
                            Share your project goals and our team will help you build efficient, future-ready energy systems with the right technology stack.
                        </p>

                        <div className="space-y-6 md:space-y-8 flex-1">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={info.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.45 }}
                                    className="flex items-start gap-6 p-6 md:p-8 rounded-[24px] border border-white/[0.05] bg-zinc-900/40 backdrop-blur-sm transition-colors hover:bg-zinc-800/50 hover:border-emerald-500/20"
                                >
                                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl shadow-inner">
                                        {info.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="text-white text-xl font-semibold mb-2">{info.title}</h4>
                                        {info.link ? (
                                            <a href={info.link} className="text-zinc-400 text-base md:text-lg hover:text-emerald-400 transition-colors break-all font-light leading-relaxed">
                                                {info.content}
                                            </a>
                                        ) : (
                                            <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed">{info.content}</p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="relative"
                    >
                        <div className="absolute -top-8 -right-6 w-32 h-32 rounded-bl-[100px] bg-emerald-500/10 hidden sm:block blur-xl" />
                        
                        <motion.div
                            className="relative rounded-[32px] border border-emerald-500/20 bg-[#0a0f0d]/80 backdrop-blur-2xl p-8 sm:p-10 md:p-12 shadow-[0_20px_80px_rgba(16,185,129,0.07)]"
                        >
                            <form onSubmit={handleSubmit} className="space-y-6 font-light">
                                <div>
                                    <label htmlFor="name" className="sr-only">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"
                                        className="w-full h-14 px-6 rounded-xl bg-black/40 border border-zinc-800 text-zinc-100 placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:bg-[#050807] focus:ring-1 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="sr-only">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Email"
                                        className="w-full h-14 px-6 rounded-xl bg-black/40 border border-zinc-800 text-zinc-100 placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:bg-[#050807] focus:ring-1 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="sr-only">Your Phone</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Phone"
                                        className="w-full h-14 px-6 rounded-xl bg-black/40 border border-zinc-800 text-zinc-100 placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:bg-[#050807] focus:ring-1 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="sr-only">Your Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        placeholder="Your Message"
                                        className="w-full px-6 py-5 rounded-xl bg-black/40 border border-zinc-800 text-zinc-100 placeholder-zinc-500 outline-none resize-none transition-all focus:border-emerald-500 focus:bg-[#050807] focus:ring-1 focus:ring-emerald-500"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    className="w-full h-16 mt-2 rounded-xl bg-emerald-500 text-black font-bold uppercase tracking-[1.5px] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                    disabled={isSubmitting}
                                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                                >
                                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                    {!isSubmitting && <FaPaperPlane className="text-sm" />}
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
