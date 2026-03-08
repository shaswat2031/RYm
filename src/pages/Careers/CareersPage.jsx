import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaLightbulb,
  FaChartLine,
  FaCogs,
  FaMapMarkerAlt,
  FaLink,
  FaRobot,
  FaStar,
  FaUsers,
  FaArrowRight,
} from 'react-icons/fa';

const CareersPage = () => {
  const [activeTab, setActiveTab] = useState('joining');

  // Perks data for "Joining Us"
  const perks = [
    {
      icon: FaLightbulb,
      title: 'Be part of the change',
      description: 'Work on technologies that revolutionize renewable energy, smart automation, and advanced technologies, creating real impact for a greener planet.',
    },
    {
      icon: FaChartLine,
      title: 'Growth & development',
      description: 'Gain hands-on experience through R&D, live projects, and technical mentorship in a company driven by continuous learning and innovation.',
    },
    {
      icon: FaCogs,
      title: 'Innovation-driven culture',
      description: 'Collaborate with brilliant engineers and researchers where creative thinking, shared knowledge, and breakthrough ideas thrive.',
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Relocation & support',
      description: 'We assist with relocation, providing support and resources for seamless transition into the RYM ecosystem.',
    },
    {
      icon: FaLink,
      title: 'Global collaboration',
      description: 'Engage with partners, clients, and industry leaders globally, expanding your network and learning opportunities beyond boundaries.',
    },
    {
      icon: FaRobot,
      title: 'Industry of the future',
      description: 'Be part of the technology frontier shaping energy-driven sustainability through emerging tech and smart systems.',
    },
  ];

  // Life at RYM sections for "Joining Us"
  const lifeAtRym = [
    {
      title: 'How we Inspire',
      description: 'RYM Grenergy is an innovative tech company driven by passion in renewable energy and automation. Through cutting-edge technology, we are shaping the future by pioneering smart green solutions for efficiency and sustainability in the industry.',
    },
    {
      title: 'How we Act',
      description: 'At RYM Grenergy, innovators from diverse backgrounds come together with shared purpose, collaborating on impactful projects. United by our drive to transform energy and technology, we empower each team member to grow with us.',
    },
    {
      title: 'How we Grow',
      description: 'RYM Grenergy brings together innovators driven by a common mission: to shape the future with intelligent, sustainable, and eco-friendly solutions. We enable collaborative growth and technological innovation for sustainable future.',
    },
  ];

  // Jobs data for "Joining Us"
  const jobs = [
    { title: 'Design' },
    { title: 'Manufacturing' },
    { title: 'Engineering' },
    { title: 'Design' },
    { title: 'Manufacturing' },
    { title: 'Engineering' },
  ];

  // Learning data for "Students"
  const studentBenefits = [
    {
      icon: FaStar,
      title: 'Learning & Mentorship',
      description: 'Gain hands-on experience through diverse projects and learn from industry experts driving innovation in renewable energy and automation.',
    },
    {
      icon: FaRobot,
      title: 'Innovation Exposure',
      description: 'Work on next-generation technologies and smart systems, gaining practical exposure to breakthrough ideas in renewable energy.',
    },
  ];

  // Life at RYM for Students
  const studentLifeAtRym = [
    {
      icon: FaUsers,
      title: 'Students',
      description: 'At RYM Grenergy, many of our opportunities for students and young professionals don\'t require a degree as we value skills. Currently pursuing emerging technologies or skilled tradespeople are welcome.',
    },
    {
      icon: FaUsers,
      title: 'Cultural Fit',
      description: 'Built on innovation, responsibility, and sustainability, cultural fit is an important part of how we grow our team. If you are excited about innovation and ambitious energy in renewable energy.',
    },
    {
      icon: FaStar,
      title: 'Passion for our mission',
      description: 'At RYM Grenergy, our mission is to drive the future of sustainable energy at the heart of everything we do. We believe in ownership, continuous learning, and empowering every team member to grow with us.',
    },
  ];

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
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
              Careers
            </motion.h1>

            {/* Tab Navigation */}
            <motion.div
              className="flex justify-center gap-8 mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <button
                onClick={() => setActiveTab('joining')}
                className={`text-lg font-medium transition-all duration-300 pb-2 border-b-2 ${
                  activeTab === 'joining'
                    ? 'border-emerald-400 text-white'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                Joining Us
              </button>
              <button
                onClick={() => setActiveTab('students')}
                className={`text-lg font-medium transition-all duration-300 pb-2 border-b-2 ${
                  activeTab === 'students'
                    ? 'border-emerald-400 text-white'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                Students
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Joining Us Tab */}
      {activeTab === 'joining' && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={tabVariants}
        >
          {/* Becoming a dRYMer Section */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">Becoming a dRYMer</h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                      At RYM Grenergy, we are driven by innovation and sustainability. With a passion for renewable energy, smart automation, and advanced technologies, we design and develop eco-friendly solutions such as solid-state batteries, AI-powered inverter systems, our next-simple—what we build today will power a greener tomorrow. If this appeals to you, join us and become part of our journey towards a smarter, sustainable future.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-emerald-400 text-black px-6 py-2 font-semibold rounded hover:bg-emerald-300 transition-colors"
                    >
                      Find Your Challenge →
                    </motion.button>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="h-64 md:h-80 bg-gray-700 rounded"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Perks Section */}
          <section className="relative py-16 md:py-24 bg-gradient-to-b from-black via-emerald-500/5 to-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-center mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Some perks when joining RYM Grenergy
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  {perks.map((perk, index) => {
                    const IconComponent = perk.icon;
                    return (
                      <motion.div
                        key={index}
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="flex justify-center mb-4">
                          <IconComponent className="text-emerald-400 text-4xl" />
                        </div>
                        <h3 className="text-lg font-semibold mb-3">{perk.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{perk.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Life at RYM Section */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-center mb-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Life at RYM Grenergy
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {lifeAtRym.map((item, index) => (
                    <motion.div
                      key={index}
                      className="bg-gradient-to-br from-emerald-500/10 to-black border border-emerald-500/20 rounded-lg p-8"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ borderColor: 'rgba(16, 185, 129, 0.5)' }}
                    >
                      <div className="h-32 bg-gray-700 rounded mb-6" />
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                      <motion.button
                        whileHover={{ x: 5 }}
                        className="mt-6 text-emerald-400 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                      >
                        Know More →
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Jobs Section */}
          <section className="relative py-16 md:py-24 bg-gradient-to-b from-black via-emerald-500/5 to-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-center mb-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Learn more about our different jobs
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {jobs.map((job, index) => (
                    <motion.div
                      key={index}
                      className="h-40 bg-gray-700 rounded flex items-end justify-start p-6 hover:bg-gray-600 transition-all cursor-pointer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-semibold mb-8">Your Questions Answered....</h2>
                </motion.div>
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  {[
                    { q: 'Can I work remote?', a: 'At RYM Grenergy, our teams are dynamic and often collaborate across different locations. At times, it may be more efficient to work remotely for a short period, provided it aligns with team goals and ongoing projects. However, for production roles that require direct interaction with our systems and technologies, on-site presence remains essential.' },
                    { q: 'What will I learn?', a: 'Our program covers comprehensive training in renewable energy, smart automation, AI/ML, IoT systems, and advanced technology implementation.' },
                    { q: 'What kind of employment can I get?', a: 'We offer various positions including full-time roles, internships, contract positions, and project-based opportunities across engineering, design, and manufacturing.' },
                  ].map((faq, index) => (
                    <motion.div
                      key={index}
                      className="border-b border-emerald-500/20 pb-4 cursor-pointer group"
                      whileHover={{ x: 5 }}
                    >
                      <h3 className="text-lg font-semibold group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                        {faq.q}
                        <FaArrowRight className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-gray-400 text-sm mt-2">{faq.a}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        </motion.div>
      )}

      {/* Students Tab */}
      {activeTab === 'students' && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={tabVariants}
        >
          {/* Calling all Students Section */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">Calling all Students!</h2>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                      Developing sustainable technologies and smart energy systems is a bold endeavor. At RYM Grenergy, we invite you to be part of it. Together, we are driving innovation in renewable energy, AI, and IoT to create solutions that make a real impact on the planet. We believe in ownership, continuous learning, and empowering every team member to grow with us. Explore our work cultures and learn how you can contribute to shaping a smarter, green future.
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="h-64 md:h-80 bg-gray-700 rounded"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* A Place to Grow Section */}
          <section className="relative py-16 md:py-24 bg-gradient-to-b from-black via-emerald-500/5 to-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-center mb-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  A Place to Grow
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {studentBenefits.map((benefit, index) => {
                    const IconComponent = benefit.icon;
                    return (
                      <motion.div
                        key={index}
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="flex justify-center mb-4">
                          <IconComponent className="text-emerald-400 text-4xl" />
                        </div>
                        <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Testimonial Section */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <p className="text-2xl md:text-3xl font-semibold leading-relaxed mb-6">
                      "It has actually been like a second university, I have learnt so much in such a short period of time.
                    </p>
                    <p className="text-gray-400 text-sm italic">Dummy Name - Manufacturing Associate - Madhya Pradesh</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="h-64 md:h-80 bg-gray-700 rounded"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Life at RYM for Students */}
          <section className="relative py-16 md:py-24 bg-gradient-to-b from-black via-emerald-500/5 to-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-semibold text-center mb-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Life at RYM Grenergy
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {studentLifeAtRym.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.div
                        key={index}
                        className="bg-gradient-to-br from-emerald-500/10 to-black border border-emerald-500/20 rounded-lg p-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ borderColor: 'rgba(16, 185, 129, 0.5)' }}
                      >
                        <div className="flex justify-center mb-4">
                          <IconComponent className="text-emerald-400 text-3xl" />
                        </div>
                        <div className="h-32 bg-gray-700 rounded mb-6" />
                        <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section for Students */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-semibold mb-8">Your Questions Answered....</h2>
                </motion.div>
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  {[
                    { q: 'Can I work remote?', a: 'At RYM Grenergy, our teams are dynamic and often collaborate across different locations. At times, it may be more efficient to work remotely for a short period, provided it aligns with team goals and ongoing projects. However, for production roles that require direct interaction with our systems and technologies, on-site presence remains essential.' },
                    { q: 'What will I learn?', a: 'Our student program covers comprehensive training in renewable energy, smart automation, AI/ML, IoT systems, and advanced technology implementation with real project experience.' },
                    { q: 'What kind of employment can I get?', a: 'We offer internships, apprenticeships, project-based opportunities, and potential full-time positions across various departments.' },
                  ].map((faq, index) => (
                    <motion.div
                      key={index}
                      className="border-b border-emerald-500/20 pb-4 cursor-pointer group"
                      whileHover={{ x: 5 }}
                    >
                      <h3 className="text-lg font-semibold group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                        {faq.q}
                        <FaArrowRight className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-gray-400 text-sm mt-2">{faq.a}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        </motion.div>
      )}
    </div>
  );
};

export default CareersPage;
