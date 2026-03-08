import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
  FaQuoteLeft,
  FaLightbulb,
  FaUsers,
  FaGlobe
} from 'react-icons/fa';
import leaderOne from '../../assets/images/testimonials.jpg';
import leaderTwo from '../../assets/images/testimonials (1).jpg';
import leaderThree from '../../assets/images/testimonials (2).jpg';
import collageOne from '../../assets/images/Section_Image.jpeg';
import collageTwo from '../../assets/images/Achievement_Image.png';
import collageThree from '../../assets/images/Processors.jpeg';
import collageFour from '../../assets/images/Weighbridge_AI.png';
import teamImage from '../../assets/images/testimonials.png';

const leaders = [
  {
    name: 'Yograj Rundhanker',
    role: 'Founder & CEO',
    text: 'Specializes in AI/ML and IoT innovations for sustainability, leading projects like Ultron, AI Drive Through, and Rezonix to enhance efficiency and eco-friendly technology.',
    image: leaderOne,
  },
  {
    name: 'Aryan Saini',
    role: 'CTO',
    text: 'Specializes in Web Development and Embedded Systems, driving innovation in IoT, AI-powered automation, and smart technologies for seamless integration and efficiency.',
    image: leaderTwo,
  },
  {
    name: 'Khushi Minda',
    role: 'VP, Product Development',
    text: 'Specializes in electronics, leading the design and innovation of smart energy systems, IoT devices, and advanced automation solutions for enhanced efficiency and sustainability.',
    image: leaderThree,
  },
];

const AboutPage = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitting, setSubmitting] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      alert('Thank you! We will reach out to you soon.');
      setForm({ name: '', phone: '', email: '' });
      setSubmitting(false);
    }, 1200);
  };

  const collageImages = [collageOne, collageTwo, collageThree, collageFour];

  return (
    <div className="bg-[#050505] text-white selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-black to-black" />
        <div className="absolute top-24 left-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-teal-500/5 blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }} />

        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-[0.2em] mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Unveiling Our Journey
            </motion.span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-none">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">RYM Grenergy</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
              We are a team of visionary engineers and technologists dedicated to building the sustainable energy infrastructure of tomorrow through innovation and intelligent design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Leadership Section ── */}
      <section className="relative py-24 md:py-32 bg-black overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <div className="lg:w-1/3">
              <motion.div
                className="inline-flex items-center gap-3 mb-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="h-0.5 w-12 bg-emerald-500" />
                <span className="text-emerald-400 text-sm font-bold uppercase tracking-widest">The Minds Behind</span>
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Our Leadership</h2>
              <p className="text-zinc-400 leading-relaxed font-light">
                Guided by excellence and a commitment to sustainability, our leadership team drives the strategic vision of RYM Grenergy.
              </p>
            </div>

            <div className="lg:w-2/3 flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 lg:p-12 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.05]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl group-hover:bg-emerald-500/20 transition-all" />
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden border-2 border-emerald-500/20 flex-shrink-0">
                    <img src={leaders[0].image} alt={leaders[0].name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{leaders[0].name}</h3>
                    <p className="text-emerald-400 font-medium uppercase tracking-widest text-sm mb-4">{leaders[0].role}</p>
                    <p className="text-zinc-400 font-light leading-relaxed">{leaders[0].text}</p>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {leaders.slice(1).map((leader, index) => (
                  <motion.div
                    key={leader.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-white/[0.02] border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-6 mb-6">
                      <div className="w-20 h-20 rounded-xl overflow-hidden border border-emerald-500/20">
                        <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">{leader.name}</h4>
                        <p className="text-emerald-400 text-xs font-medium uppercase tracking-widest">{leader.role}</p>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed">{leader.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="relative py-24 md:py-32 border-y border-white/5 bg-[#080808]">
        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
                Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Excellence</span> Since 2022
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
                    <FaLightbulb />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">The Vision</h4>
                    <p className="text-zinc-400 font-light leading-relaxed">
                      In 2022, we announced a bold plan: to enable the future of energy by developing the world&apos;s greenest battery cell.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
                    <FaGlobe />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Smart Solutions</h4>
                    <p className="text-zinc-300 font-light leading-relaxed">
                      We build AI-driven solutions, smart automation platforms, and IoT-enabled hardware. We focus on applied deep-tech research and rapid prototyping.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
                    <FaUsers />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Global Impact</h4>
                    <p className="text-zinc-400 font-light leading-relaxed text-sm">
                      Translating ideas into scalable digital-physical technologies that solve real-world challenges across energy, infrastructure, and mobility.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {collageImages.map((image, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 ${index === 0 ? 'col-span-2 h-64 shadow-2xl shadow-emerald-500/5' : 'h-48'
                    }`}
                >
                  <img
                    src={image}
                    alt={`Project ${index + 1}`}
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-6">
                    <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Innovation Lab</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Team Message Section ── */}
      <section className="relative py-24 md:py-40 bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group"
            >
              <img src={teamImage} alt="RYM Team" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-2">Join the Revolution</p>
                <h3 className="text-2xl font-bold">The RYM Family</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <FaQuoteLeft className="text-5xl text-emerald-500/20 mb-8" />
              <p className="text-3xl md:text-4xl font-semibold leading-tight mb-8">
                &ldquo;I wanted to be a part of something big. Wow, did I get what I asked for!&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-emerald-500" />
                <div>
                  <h5 className="text-lg font-bold">Aryan Saini</h5>
                  <p className="text-zinc-500 text-sm italic">CTO - Haryana, India</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Map Section ── */}
      <section className="relative py-24 bg-[#050505]">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Global Presence</h2>
          <motion.div
            className="rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-emerald-500/5 h-[400px] md:h-[500px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <iframe
              title="RYM Grenergy Location"
              src="https://maps.google.com/maps?q=Gurugram%20NCR%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full grayscale contrast-[1.2] invert-[0.9] opacity-80"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Contact Section (Product Style) ── */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-black border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-5xl md:text-6xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
                Get In Touch<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">With Us!</span>
              </h2>
              <p className="text-emerald-400/80 text-base md:text-lg leading-relaxed max-w-md font-light mb-10">
                Begin your journey at RYM.<br />
                Fill in your details and our team will reach out to you within 24 hours.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: <FaMapMarkerAlt />, text: 'Gurugram, NCR, India' },
                  { icon: <FaPhoneAlt />, text: '+91-82000-55645' },
                  { icon: <FaEnvelope />, text: 'contact@rym-grenergy.com' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-zinc-400">
                    <div className="text-emerald-500 text-lg">{item.icon}</div>
                    <span className="text-sm font-medium tracking-wide">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-emerald-500/40"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-emerald-400/20 to-teal-400/10 rounded-[28px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="relative bg-[#0f0f0f] border border-white/[0.08] rounded-[24px] p-8 sm:p-10 lg:p-12 backdrop-blur-sm shadow-2xl">
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

                <form onSubmit={submit} className="flex flex-col gap-6">
                  {[
                    { name: 'name', type: 'text', placeholder: 'Name*' },
                    { name: 'phone', type: 'tel', placeholder: 'Phone Number*' },
                    { name: 'email', type: 'email', placeholder: 'Email*' },
                  ].map((field) => (
                    <div key={field.name} className="relative group/input">
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handle}
                        required
                        placeholder={field.placeholder}
                        className="w-full px-5 py-4 bg-white border-2 border-zinc-200 rounded-xl text-black text-sm font-semibold placeholder-zinc-400 outline-none focus:border-emerald-500 focus:shadow-[0_0_0_4px_rgba(16,185,129,0.1)] transition-all duration-300"
                      />
                    </div>
                  ))}

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.02 }}
                    whileTap={{ scale: submitting ? 1 : 0.97 }}
                    className="relative mt-2 flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-black text-sm uppercase tracking-[0.2em] disabled:opacity-60 transition-all duration-300 overflow-hidden group/btn hover:shadow-[0_15px_35px_rgba(16,185,129,0.35)]"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                    <span className="relative z-10">{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                    <FaArrowRight className="relative z-10 text-xs" />
                  </motion.button>

                  <p className="text-[10px] text-zinc-500 leading-relaxed text-center mt-2">
                    By clicking on "Submit" you are agreeing to our <span className="text-emerald-400 underline cursor-pointer hover:text-emerald-300 transition-colors">Privacy Policy</span> and are allowing us (RYM Energy) and our service partners to get in touch with you.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <button
        className="fixed bottom-10 right-10 w-12 h-12 bg-emerald-500 text-black rounded-full flex items-center justify-center hover:bg-emerald-400 transition-all z-50 shadow-2xl shadow-emerald-500/50 active:scale-90"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
};

export default AboutPage;
