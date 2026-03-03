import React from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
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
  const collageImages = [collageOne, collageTwo, collageThree, collageFour];

  return (
    <div className="bg-black text-white">
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-36 md:pb-24">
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
              About
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="hidden lg:flex lg:col-span-1 items-start justify-center pt-8">
                <p className="text-4xl font-bold text-emerald-400 rotate-180 tracking-wide" style={{ writingMode: 'vertical-rl' }}>
                  Our Leadership
                </p>
              </div>

              <div className="lg:col-span-11">
                {/* First Leader - Yograj Rundhanker */}
                <motion.article
                  className="max-w-sm mx-auto mb-12"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="relative overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={leaders[0].image}
                      alt={leaders[0].name}
                      className="w-full h-64 object-cover transition-all duration-500 group-hover:brightness-110"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-emerald-400/80 transition-all duration-500 group-hover:bg-emerald-400/90"></div>
                    <motion.div
                      className="absolute bottom-4 right-4 text-right"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-lg font-medium text-white group-hover:text-emerald-200 transition-colors duration-300">{leaders[0].name}</h3>
                      <div className="w-12 h-0.5 bg-white/50 group-hover:bg-white transition-all duration-300 my-2 ml-auto" />
                      <p className="text-white/90 italic text-xs mt-1 group-hover:text-white transition-colors duration-300">{leaders[0].role}</p>
                    </motion.div>
                  </motion.div>
                  <motion.div
                    className="mt-6 text-center text-xs text-zinc-400 leading-relaxed px-2 group-hover:text-zinc-300 transition-colors duration-300"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    {leaders[0].text}
                  </motion.div>
                </motion.article>

                {/* Other Two Leaders - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                  {leaders.slice(1).map((leader, index) => (
                    <motion.article
                      key={leader.name}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index + 1) * 0.1, duration: 0.5 }}
                    >
                      <motion.div
                        className="relative overflow-hidden group cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-64 object-cover transition-all duration-500 group-hover:brightness-110"
                        />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-emerald-400/80 transition-all duration-500 group-hover:bg-emerald-400/90"></div>
                        <motion.div
                          className="absolute bottom-4 left-4"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 }}
                        >
                          <h3 className="text-base font-medium text-white group-hover:text-emerald-200 transition-colors duration-300">{leader.name}</h3>
                          <div className="w-10 h-0.5 bg-white/50 group-hover:bg-white transition-all duration-300 my-2" />
                          <p className="text-white/90 italic text-xs mt-1 group-hover:text-white transition-colors duration-300">{leader.role}</p>
                        </motion.div>
                      </motion.div>
                      <motion.div
                        className="mt-6 text-xs text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors duration-300"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        {leader.text}
                      </motion.div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold mb-8">We are RYM Grenergy</h2>
              <p className="text-zinc-300 max-w-2xl leading-relaxed mb-4">
                In 2022, we announced a bold and simple plan: to enable the future of energy by developing the world&apos;s greenest battery cell.
              </p>
              <p className="text-zinc-300 max-w-2xl leading-relaxed text-sm">
                At RYM Grenergy, we build AI-driven solutions, smart automation platforms, IoT-enabled hardware,
                and intelligent embedded systems. We focus on applied deep-tech research and rapid prototyping,
                translating ideas into scalable digital-physical technologies that solve real-world challenges
                across energy, infrastructure, mobility, public safety, and industrial domains. By combining
                artificial intelligence, edge computing, and smart hardware design, we create adaptable systems
                that enhance efficiency, resilience, and long-term impact.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-5">
              {collageImages.map((image, index) => (
                <div
                  key={image}
                  className={`relative overflow-hidden border border-white/10 bg-zinc-900 ${
                    index === 0 ? 'col-span-2 h-56 md:h-64' : 'h-44 md:h-48'
                  }`}
                >
                  <img
                    src={image}
                    alt={`About collage ${index + 1}`}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-center mb-12">Meet the team</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-white/5 border border-white/10 p-8 md:p-10">
              <p className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                “I wanted to be a part of something big. Wow, did I get what I asked for!”
              </p>
              <div className="w-14 h-0.5 bg-emerald-400 mb-3" />
              <p className="text-zinc-400 text-sm italic">
                Dummy Name - Manufacturing Associate - Madhya Pradesh
              </p>
            </div>
            <div className="border border-white/10 bg-zinc-900 overflow-hidden h-72 md:h-96">
              <img src={teamImage} alt="Meet the team" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-6xl mx-auto border border-white/10 overflow-hidden">
            <iframe
              title="RYM Grenergy Location"
              src="https://maps.google.com/maps?q=Gurugram%20NCR%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 md:h-80"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold mb-4">Get In Touch With Us!</h2>
              <p className="text-zinc-300 leading-relaxed max-w-md mb-8">
                Begin your journey at RYM. Fill in your details and our team will reach out to you.
              </p>

              <div className="space-y-4 text-zinc-300 text-sm">
                <p className="flex items-center gap-3"><FaMapMarkerAlt className="text-emerald-400" /> Gurugram, NCR, India</p>
                <p className="flex items-center gap-3"><FaPhoneAlt className="text-emerald-400" /> +91-82000-55645</p>
                <p className="flex items-center gap-3"><FaEnvelope className="text-emerald-400" /> contact@rym-grenergy.com</p>
              </div>
            </div>

            <form className="bg-zinc-900/80 border border-white/10 p-6 md:p-8 space-y-4">
              <input
                type="text"
                placeholder="Name*"
                className="w-full bg-white/90 text-black px-4 py-3 outline-none border border-transparent focus:border-emerald-400"
              />
              <input
                type="tel"
                placeholder="Phone Number*"
                className="w-full bg-white/90 text-black px-4 py-3 outline-none border border-transparent focus:border-emerald-400"
              />
              <input
                type="email"
                placeholder="Email*"
                className="w-full bg-white/90 text-black px-4 py-3 outline-none border border-transparent focus:border-emerald-400"
              />
              <button
                type="submit"
                className="w-full bg-emerald-400 text-black font-semibold py-3 hover:bg-emerald-300 transition-colors"
              >
                Submit
              </button>
              <p className="text-xs text-zinc-500 leading-relaxed">
                By clicking on &quot;Submit&quot; you are agreeing to our Privacy Policy and are allowing us (RYM Energy) and our service partners to get in touch with you.
              </p>
            </form>
          </div>
        </div>
      </section>

      <button
        className="fixed bottom-6 right-6 w-10 h-10 bg-emerald-400 text-black flex items-center justify-center hover:bg-emerald-300 transition-colors z-30"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
};

export default AboutPage;
