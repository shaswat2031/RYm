import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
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
    // Handle form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-black to-black" />
        <div className="absolute top-24 left-1/4 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            <motion.h1
              className="text-4xl md:text-6xl font-semibold text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Contact
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left Side - Text */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">Get In Touch With Us!</h2>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  Begin your journey at RYM. Fill in your details and our team will reach out to you
                </p>
              </motion.div>

              {/* Right Side - Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gray-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8 md:p-10"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name*"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-white text-black placeholder-gray-500 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number*"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-white text-black placeholder-gray-500 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email*"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-white text-black placeholder-gray-500 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-emerald-400 text-black font-semibold py-3 rounded hover:bg-emerald-300 transition-colors"
                  >
                    {submitted ? 'Message Sent!' : 'Submit'}
                  </motion.button>

                  {/* Privacy Notice */}
                  <p className="text-gray-500 text-xs leading-relaxed">
                    By clicking on "Submit" you are agreeing to our Privacy Policy and are allowing us (RYM Energy) and our service partners to get in touch with you
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-black via-emerald-500/5 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <FaMapMarkerAlt className="text-emerald-400 text-3xl" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Location</h3>
                <p className="text-gray-400 text-sm">
                  Gurugram, NCR, India
                </p>
              </motion.div>

              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <FaPhoneAlt className="text-emerald-400 text-3xl" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Phone</h3>
                <p className="text-gray-400 text-sm">
                  +91-82000-58645
                </p>
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <FaEnvelope className="text-emerald-400 text-3xl" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Email</h3>
                <p className="text-gray-400 text-sm">
                  contact@rym-grenergy.com
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                Let's Work Together
              </h2>
              <p className="text-gray-400 text-sm md:text-base mb-8">
                Whether you have a question, want to explore our products, or discuss a partnership opportunity, we'd love to hear from you. Reach out today and let's shape the future together.
              </p>
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-emerald-400 text-black px-8 py-3 font-semibold rounded hover:bg-emerald-300 transition-colors"
              >
                Get Started <FaArrowRight />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
