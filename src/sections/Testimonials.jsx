import React from 'react';
import { motion } from 'framer-motion';
import { testimonialsData } from '../data/data';

const Testimonials = () => {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px]" id="testimonials">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(0,255,136,0.05)_0%,transparent_70%)] pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Wall of Love</span>
          </h2>
          <p className="text-[clamp(0.95rem,1.5vw,1.2rem)] text-[#a0a0a0] max-w-[600px] mx-auto mb-10 md:mb-[60px]">
            What our clients say about working with us
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5 md:gap-[32px] mt-[40px] md:mt-[60px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonialsData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="relative bg-[#111111] border border-[#222222] rounded-[16px] md:rounded-[20px] p-6 md:p-7 lg:p-[32px] transition-all duration-300 overflow-hidden group hover:border-[#10b981] hover:shadow-[0_8px_30px_rgba(0,255,136,0.15)] flex flex-col"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="flex gap-3 md:gap-4 mb-5 md:mb-6">
                <div className="w-[50px] h-[50px] md:w-[55px] md:h-[55px] lg:w-[60px] lg:h-[60px] min-w-[50px] md:min-w-[55px] lg:min-w-[60px] rounded-full overflow-hidden border-2 border-[#10b981] bg-[#1a1a1a]">
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-[1rem] md:text-[1.05rem] lg:text-[1.1rem] mb-1 text-white font-semibold font-heading">{testimonial.name}</h4>
                  <p className="text-[0.8rem] md:text-[0.85rem] lg:text-[0.9rem] text-[#10b981] mb-0.5">{testimonial.position}</p>
                  <p className="text-[0.8rem] md:text-[0.85rem] text-[#a0a0a0]">{testimonial.company}</p>
                </div>
              </div>

              <div className="relative mb-5 md:mb-6 flex-1">
                <div className="absolute -top-2 -left-2 md:-top-2.5 md:-left-2.5 text-[3rem] md:text-[4rem] text-[#00ff88]/10 font-serif leading-none">"</div>
                <p className="text-[0.9rem] md:text-[0.95rem] lg:text-[1rem] leading-[1.7] md:leading-[1.8] text-[#e0e0e0] relative z-10 m-0">{testimonial.content}</p>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-3 sm:gap-0 pt-4 md:pt-5 border-t border-[#222222] mt-auto">
                <span className="text-[0.8rem] md:text-[0.85rem] text-[#a0a0a0]">{testimonial.date}</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="text-[#10b981] text-[1rem] md:text-[1.2rem]"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="absolute -top-1/2 -left-1/2 w-1/2 h-[200%] bg-gradient-to-r from-transparent via-[#00ff88]/10 to-transparent -translate-x-full -translate-y-full transition-transform duration-[800ms] pointer-events-none group-hover:translate-x-full group-hover:translate-y-full"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
