import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { projectsData } from '../data/data';
import './Projects.css';

const CountUp = ({ end, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return (
    <motion.h3
      className="gradient-text"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
    >
      {count}{suffix}
    </motion.h3>
  );
};

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <motion.div
          className="projects-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Our <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Deployed solutions making a real-world impact
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              className="project-item"
              variants={itemVariants}
              whileHover={{ x: 10, scale: 1.02 }}
            >
              <div className="project-icon">
                <FaCheckCircle />
              </div>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.client}</p>
              </div>
              <div className="project-number">
                {String(project.id).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="stat-card">
            <CountUp end={100} suffix="+" duration={2} />
            <p>Total Deployments</p>
          </div>
          <div className="stat-card">
            <CountUp end={50} suffix="+" duration={2} />
            <p>Active Installations</p>
          </div>
          <div className="stat-card">
            <CountUp end={99.9} suffix="%" duration={2} />
            <p>System Uptime</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
