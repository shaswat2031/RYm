import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { testimonialsData } from '../../data/data';
import ctaVisual from '../../assets/images/image.png';

const TestimonialsPage = () => {
  return (
    <div className="relative bg-[#040406] text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute top-[35%] -left-32 w-[420px] h-[420px] bg-teal-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] -right-32 w-[450px] h-[450px] bg-emerald-400/10 rounded-full blur-[140px]" />
      </div>

      <section className="relative pt-28 md:pt-32 pb-16 md:pb-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-emerald-400 uppercase tracking-[0.22em] text-xs font-semibold mb-4">Testimonials</p>
            <h1 className="text-[2rem] sm:text-[2.8rem] md:text-[4.2rem] leading-[1.05] font-black tracking-tight">
              Voices Behind
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300"> RYM Impact</span>
            </h1>
            <div className="mt-5 flex items-center gap-2 text-zinc-400 text-sm">
              <Link to="/" className="hover:text-emerald-300 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-zinc-200">Testimonials</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-end mb-10 md:mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold leading-tight"
            >
              What Our Clients
              <br />
              <span className="text-emerald-400">Say About Us</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-zinc-400 leading-8 max-w-xl lg:ml-auto"
            >
              Every collaboration reflects our focus on innovation, delivery quality, and measurable outcomes. These experiences come from partners who trusted RYM Grenergy for real-world transformation.
            </motion.p>
          </div>

          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-24 bg-linear-to-r from-[#040406] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-24 bg-linear-to-l from-[#040406] to-transparent z-10" />

            <div className="flex w-max animate-[testimonialsMarquee_36s_linear_infinite]">
              {[0, 1].map((row) => (
                <div key={row} className="flex gap-6 md:gap-8 pr-6 md:pr-8" aria-hidden={row === 1}>
                  {testimonialsData.map((item, index) => (
                    <motion.article
                      key={`${row}-${item.id}`}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.06 }}
                      className="group w-[340px] md:w-[420px] min-h-[260px] border border-white/15 bg-linear-to-br from-white/6 to-white/2 rounded-2xl p-6 md:p-7 flex flex-col shrink-0"
                    >
                      <div className="flex gap-1 text-amber-300 text-sm mb-4">{'★★★★★'}</div>
                      <p className="text-zinc-200 leading-7 mb-6 flex-1">{item.content}</p>

                      <div className="pt-5 border-t border-white/10 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-emerald-500/40 shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white leading-tight">{item.name}</h3>
                          <p className="text-xs text-emerald-300">{item.position} • {item.company}</p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">{item.date}</p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes testimonialsMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <section className="relative py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-white/10"
          >
            <img src={ctaVisual} alt="Get started with RYM" className="w-full h-[260px] md:h-[340px] object-cover" />
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
              <p className="text-emerald-300 text-xs md:text-sm uppercase tracking-[0.2em] mb-3">Hire Us Now</p>
              <h3 className="text-2xl md:text-5xl font-bold max-w-4xl leading-tight mb-6">Ready To Build Your Next Breakthrough?</h3>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-emerald-300 transition-colors"
              >
                Get Started
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
