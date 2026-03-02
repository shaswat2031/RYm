import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { productsData } from '../data/data';
import { FaTimes } from 'react-icons/fa';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const truncateText = (text, length = 120) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  };

  return (
    <>
      <section className="bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a] py-[50px] md:py-[100px]" id="products">
        <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] mb-4 font-bold font-heading">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#059669]">Products</span>
            </h2>
            <p className="text-[clamp(0.95rem,1.5vw,1.2rem)] text-[#a0a0a0] max-w-[600px] mx-auto mb-10 md:mb-[60px]">
              Innovative solutions designed for the future of energy
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 sm:gap-6 lg:gap-8 mt-[40px] md:mt-[60px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {productsData.map((product) => (
              <motion.div
                key={product.id}
                className="relative bg-[#111111] border border-[#222222] rounded-[16px] md:rounded-[20px] overflow-hidden transition-all duration-300 cursor-pointer group hover:border-[#10b981] hover:-translate-y-2.5"
                variants={cardVariants}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#0a0a0a] to-[#151515]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-110" />
                </div>
                <div className="p-5 md:p-6 lg:p-7 relative z-[2]">
                  <h3 className="text-[1.3rem] md:text-[1.4rem] lg:text-[1.6rem] mb-2.5 md:mb-3 text-white font-bold font-heading">{product.name}</h3>
                  <p className="text-[#a0a0a0] leading-[1.6] text-[0.9rem] md:text-[0.95rem]">{truncateText(product.description)}</p>
                  <button className="inline-block mt-4 py-2.5 px-5 bg-[#10b981] text-[#0a0a0a] border-none rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-[#066141] hover:text-white hover:translate-x-1">Read More</button>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,136,0.15)_0%,transparent_60%)] opacity-0 transition-opacity duration-[600ms] pointer-events-none z-[1] group-hover:opacity-100"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[1000] backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="relative bg-[#111111] border border-[#222222] rounded-[24px] max-w-[800px] w-full max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,255,136,0.2)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 md:top-5 md:right-5 bg-[#10b981] border-none rounded-full w-[36px] h-[36px] md:w-[44px] md:h-[44px] flex items-center justify-center cursor-pointer text-[#0a0a0a] text-[1.2rem] z-10 transition-all duration-200 hover:bg-[#059669] hover:scale-110"
                onClick={() => setSelectedProduct(null)}
              >
                <FaTimes />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8 p-6 md:p-8 lg:p-10">
                <div className="rounded-[16px] overflow-hidden border border-[#222222]">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h2 className="text-[1.5rem] md:text-[1.8rem] lg:text-[2rem] mb-4 md:mb-5 text-white font-bold font-heading">{selectedProduct.name}</h2>
                  <p className="text-[0.9rem] md:text-[0.95rem] lg:text-[1rem] leading-[1.7] md:leading-[1.8] text-[#a0a0a0]">{selectedProduct.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Products;
