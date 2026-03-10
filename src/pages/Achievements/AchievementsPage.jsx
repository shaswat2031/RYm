import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowUp } from 'react-icons/fi';
import { testimonialsData } from '../../data/data';

const AchievementsPage = () => {
  const mediaCards = [...testimonialsData, ...testimonialsData.slice(0, 3)].map((item, index) => ({
    ...item,
    id: `${item.id}-${index}`
  }));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="relative bg-black text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute top-96 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <section className="relative mx-auto max-w-[1300px] px-4 pb-20 pt-20 md:px-8 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <h1 className="text-center text-4xl font-semibold tracking-tight md:text-left md:text-6xl">
            Media & Achievements
          </h1>
          <div className="flex items-center gap-3 text-xs text-white/70">
            <button className="rounded border border-white/20 bg-white/5 px-4 py-2 transition hover:border-emerald-400/60 hover:text-emerald-300">
              Filter
            </button>
            <button className="rounded border border-white/20 bg-white/5 px-4 py-2 transition hover:border-emerald-400/60 hover:text-emerald-300">
              Relevance
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {mediaCards.map((item) => (
            <motion.article
              key={item.id}
              whileHover={{ y: -6 }}
              className="mb-6 break-inside-avoid overflow-hidden border border-emerald-400/20 bg-[#111217] shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            >
              <div className="mx-5 mt-5 h-52 border border-black/40 bg-[#c8c8c8]" aria-hidden="true" />

              <div className="space-y-2 p-5">
                <div className="flex items-center justify-between text-xs text-white/55">
                  <span className="font-semibold text-emerald-400">{item.company}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-semibold leading-tight">{item.name}</h3>
                <p className="text-sm font-medium text-white/80">{item.position}</p>
                <p className="text-sm italic leading-relaxed text-white/60">{item.content}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative border-t border-white/10 bg-gradient-to-b from-black to-[#050608] py-20">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">We are RYM Grenergy</h2>
            <p className="max-w-md text-lg italic text-white/75">
              In 2022, we announced a bold and simple plan: to enable the future of energy by developing the world&apos;s greenest battery cell.
            </p>
            <button className="inline-flex items-center gap-2 bg-emerald-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-emerald-300">
              Know More
              <FiArrowUpRight />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[320px] w-full"
          >
            <div className="absolute right-8 top-0 h-56 w-72 bg-white/8" />
            <div className="absolute bottom-3 left-0 h-56 w-44 bg-white/12" />
            <div className="absolute bottom-10 right-0 h-40 w-56 bg-white/12" />
            <div className="absolute -bottom-20 left-1/2 h-10 w-64 -translate-x-1/2 bg-white/10" />
          </motion.div>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-20">
        <div className="mx-auto flex max-w-[1300px] flex-col items-center gap-10 px-4 md:px-8">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl font-semibold leading-tight">Get In Touch With Us!</h2>
            <p className="mx-auto max-w-xl text-xl italic text-white/70">
              Begin your journey at RYM. Fill in your details and our team will reach out to you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-4 border border-white/10 bg-white/5 p-8">
            <input
              type="text"
              placeholder="Name*"
              className="w-full border border-white/20 bg-white px-4 py-3 text-black outline-none transition focus:border-emerald-500"
            />
            <input
              type="text"
              placeholder="Phone Number*"
              className="w-full border border-white/20 bg-white px-4 py-3 text-black outline-none transition focus:border-emerald-500"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full border border-white/20 bg-white px-4 py-3 text-black outline-none transition focus:border-emerald-500"
            />
            <button
              type="submit"
              className="w-full bg-emerald-400 px-4 py-3 font-semibold text-black transition hover:bg-emerald-300"
            >
              Submit
            </button>
            <p className="text-xs text-white/45">
              By clicking on "Submit" you are agreeing to our Privacy Policy and allowing us and our service partners to get in touch with you.
            </p>
          </form>
        </div>
      </section>

      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-8 right-6 z-20 flex h-12 w-12 items-center justify-center bg-emerald-400 text-black shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
        aria-label="Scroll to top"
      >
        <FiArrowUp className="text-xl" />
      </button>
    </div>
  );
};

export default AchievementsPage;
