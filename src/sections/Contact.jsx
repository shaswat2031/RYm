import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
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
      icon: <FaPhone />,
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
    <section className="relative overflow-hidden py-[50px] md:py-[100px]" id="contact">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,255,136,0.1)_0%,transparent_70%)] pointer-events-none blur-[60px]"></div>
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Touch</span>
          </h2>
          <p className="text-[clamp(0.95rem,1.5vw,1.2rem)] text-[#a0a0a0] max-w-[600px] mx-auto mb-10 md:mb-[60px]">
            Begin your journey at RYM. Fill in your details and our team will reach out to you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-[60px] items-start">
          <motion.div
            className="flex flex-row lg:flex-col gap-6 lg:sticky lg:top-[100px] overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="p-6 lg:p-8 bg-[#111111] border border-[#222222] rounded-[20px] text-center min-w-[200px] md:min-w-[250px] lg:min-w-0 transition-all duration-300 hover:border-[#10b981] hover:bg-[#1a1a1a]"
                whileHover={{ y: -5, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-[60px] h-[60px] lg:w-[70px] lg:h-[70px] bg-[#00ff88]/10 border border-[#00ff88]/30 rounded-full text-[#10b981] text-[1.5rem] lg:text-[1.8rem] mx-auto mb-5">
                  {info.icon}
                </div>
                <h4 className="text-[1.2rem] mb-3 text-white font-semibold font-heading">{info.title}</h4>
                {info.link ? (
                  <a href={info.link} className="text-[1rem] text-[#a0a0a0] transition-colors duration-200 hover:text-[#10b981]">
                    {info.content}
                  </a>
                ) : (
                  <p className="text-[1rem] text-[#a0a0a0] m-0">{info.content}</p>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="bg-[#111111] border border-[#222222] rounded-[24px] p-6 sm:p-8 lg:p-12 relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#10b981] to-[#059669]"></div>
            <form className="relative z-10 block" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-5 md:mb-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[0.95rem] font-semibold text-white">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="p-4 md:px-5 md:py-4 bg-[#0a0a0a] border border-[#222222] rounded-[12px] text-white text-[1rem] font-sans transition-all duration-300 outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#00ff88]/10"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[0.95rem] font-semibold text-white">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="p-4 md:px-5 md:py-4 bg-[#0a0a0a] border border-[#222222] rounded-[12px] text-white text-[1rem] font-sans transition-all duration-300 outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#00ff88]/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-5 md:mb-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[0.95rem] font-semibold text-white">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 12345 67890"
                    className="p-4 md:px-5 md:py-4 bg-[#0a0a0a] border border-[#222222] rounded-[12px] text-white text-[1rem] font-sans transition-all duration-300 outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#00ff88]/10"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-[0.95rem] font-semibold text-white">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="p-4 md:px-5 md:py-4 bg-[#0a0a0a] border border-[#222222] rounded-[12px] text-white text-[1rem] font-sans transition-all duration-300 outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#00ff88]/10"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-6">
                <label htmlFor="message" className="text-[0.95rem] font-semibold text-white">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="resize-y min-h-[120px] p-4 md:px-5 md:py-4 bg-[#0a0a0a] border border-[#222222] rounded-[12px] text-white text-[1rem] font-sans transition-all duration-300 outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#00ff88]/10"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="w-full mt-2 flex justify-center items-center gap-2 px-8 py-4 text-[1.05rem] font-semibold uppercase tracking-wider rounded-full bg-[#10b981] text-[#0a0a0a] border-2 border-[#10b981] disabled:opacity-60 disabled:cursor-not-allowed hover:bg-transparent hover:text-[#10b981] transition-colors duration-300"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </motion.button>

              <p className="mt-5 text-[0.85rem] text-[#a0a0a0] text-center leading-[1.6]">
                By clicking "Send Message" you are agreeing to our Privacy Policy and are allowing
                us (RYM Grenergy) and our service partners to get in touch with you.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
