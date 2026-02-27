import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaCogs } from 'react-icons/fa';
import './About.css';
import aboutImage from '../assets/images/Section_Image.jpeg';

const About = () => {
  const features = [
    {
      icon: <FaLeaf />,
      title: 'Sustainable Solutions',
      description: 'Eco-friendly battery systems and renewable technologies that reduce environmental impact.'
    },
    {
      icon: <FaBolt />,
      title: 'AI-Powered Innovation',
      description: 'Intelligent inverters and automation devices optimized for maximum efficiency.'
    },
    {
      icon: <FaCogs />,
      title: 'Smart Integration',
      description: 'IoT automation and smart grid integration for seamless energy management.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="about section" id="about">
      <div className="container">
        <motion.div
          className="about-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">RYM Grenergy</span>
          </h2>
          <p className="section-subtitle">
            Leading the future of sustainable energy solutions
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="image-wrapper">
              <img 
                src={aboutImage}
                alt="RYM Grenergy Operations" 
              />
              <div className="image-overlay"></div>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Innovative Tech Company Specializing in Sustainable Energy</h3>
            <p>
              RYM Grenergy is an innovative tech company specialising in sustainable energy
              solutions, smart automation, and renewable technologies. We develop eco-friendly
              battery systems, AI-powered inverters, and IoT automation devices to optimize
              energy efficiency and reduce environmental impact.
            </p>
            <p>
              RYM is actively working on solid-state battery technology, smart grid integration,
              and EV testbeds, collaborating with industry leaders to drive the future of green
              energy and smart infrastructure.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="about-features"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-item"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-content">
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
