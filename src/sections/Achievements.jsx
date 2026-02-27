import React from 'react';
import { motion } from 'framer-motion';
import { achievementsData } from '../data/data';
import './Achievements.css';

const Achievements = () => {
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

  const featuredAchievement = achievementsData[0];
  const otherAchievements = achievementsData.slice(1);

  return (
    <section className="achievements section" id="achievements">
      <div className="container">
        <motion.div
          className="achievements-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Latest <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="achievements-layout">
          {/* Featured Achievement - Large Card */}
          <motion.div
            className="featured-achievement"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="featured-image">
              <img src={featuredAchievement.image} alt={featuredAchievement.title} />
              <div className="featured-overlay"></div>
            </div>
            <div className="featured-content">
              <span className="achievement-category">{featuredAchievement.category}</span>
              <h3>{featuredAchievement.title}</h3>
              <p>{featuredAchievement.description}</p>
            </div>
          </motion.div>

          {/* Other Achievements - Grid */}
          <motion.div
            className="achievements-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {otherAchievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                className="achievement-card"
                variants={cardVariants}
                whileHover={{ y: -10 }}
              >
                <div className="achievement-image">
                  <img src={achievement.image} alt={achievement.title} />
                  <div className="achievement-overlay"></div>
                </div>
                <div className="achievement-content">
                  <span className="achievement-category">{achievement.category}</span>
                  <h4>{achievement.title}</h4>
                  <p>{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
