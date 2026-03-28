import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-4 md:pt-24 md:pb-6">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-black to-black" />
        <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto text-center">
            <motion.h1
              className="text-5xl md:text-6xl font-bold tracking-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Contact Us
            </motion.h1>
            <motion.p
              className="text-zinc-400 text-sm md:text-base"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Contact Section - Two Column Layout */}
      <section className="relative py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
              {/* Left Column - Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 rounded-3xl p-8 lg:p-10 backdrop-blur-sm">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Get In Touch</h3>
                  <p className="text-zinc-400 text-sm mb-8">Connect with our team to explore innovative solutions for your energy needs.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:bg-white/8 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:bg-white/8 transition-all"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:bg-white/8 transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <textarea
                        name="message"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        required
                        className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:bg-white/8 transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-black font-semibold py-3.5 rounded-lg hover:shadow-[0_10px_30px_rgba(16,185,129,0.4)] transition-all"
                    >
                      {submitted ? 'Message Sent!' : 'Send Message'}
                    </motion.button>

                    <p className="text-zinc-500 text-xs leading-relaxed">
                      By submitting, you agree to our Privacy Policy and consent to our data collection practices.
                    </p>
                  </form>
                </div>
              </motion.div>

              {/* Right Column - Contact Info & Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Contact Info Cards */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-2xl p-6 text-center hover:border-emerald-500/30 transition-all">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 mb-4 mx-auto">
                      <FaPhoneAlt className="text-emerald-400 text-lg" />
                    </div>
                    <h4 className="font-semibold mb-2 text-sm">Phone</h4>
                    <p className="text-zinc-400 text-xs">+91-82000-55645</p>
                  </div>

                  {/* Email */}
                  <div className="bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-2xl p-6 text-center hover:border-emerald-500/30 transition-all">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 mb-4 mx-auto">
                      <FaEnvelope className="text-emerald-400 text-lg" />
                    </div>
                    <h4 className="font-semibold mb-2 text-sm">Email</h4>
                    <p className="text-zinc-400 text-xs">contact@rym-grenergy.com</p>
                  </div>

                  {/* Location */}
                  <div className="col-span-2 bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-2xl p-6 text-center hover:border-emerald-500/30 transition-all">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 mb-4 mx-auto">
                      <FaMapMarkerAlt className="text-emerald-400 text-lg" />
                    </div>
                    <h4 className="font-semibold mb-2">Our Office</h4>
                    <p className="text-zinc-400 text-xs">Gurugram, NCR, India</p>
                  </div>
                </div>

                {/* Map */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm h-80">
                  <iframe
                    title="RYM Grenergy Location"
                    src="https://maps.google.com/maps?q=Gurugram%20NCR%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full"
                    style={{ filter: 'grayscale(0.48) saturate(0.72) brightness(0.68) contrast(1.1)' }}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-emerald-500/18 mix-blend-multiply" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-b from-black via-emerald-500/5 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgPjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAgTDYwIDYwIiBzdHJva2U9IiMwIiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTYwIDAgTDAgNjAiIHN0cm9rZT0iIzAiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9zdmc+')] opacity-10" />
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Ready to Transform <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Your Energy Future?</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
                Join RYM Grenergy in building sustainable, intelligent solutions. Let's create impact together.
              </p>
              
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
