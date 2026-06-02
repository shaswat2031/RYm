import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
const Logo = '/RYM_logo_navbar_300x120.png';
const MobileLogo = '/android-chrome-512x512.png';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('/');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setActiveTab(location.pathname);
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Products', to: '/products' },
    { name: 'Projects', to: '/projects' },
    { name: 'Testimonials', to: '/testimonials' },
    { name: 'Contact', to: '/contact' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled
          ? 'py-4 bg-[#050505]/80 backdrop-blur-2xl border-b border-zinc-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'py-6 bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0 group">
            {/* Desktop Logo */}
            <motion.img
              src={Logo}
              alt="RYM Grenergy"
              className={`hidden sm:block transition-all duration-500 object-contain ${isScrolled ? 'h-14 sm:h-16 -my-3' : 'h-20 sm:h-24 -my-5'
                }`}
              whileHover={{ scale: 1.05, filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))' }}
              whileTap={{ scale: 0.95 }}
            />
            {/* Mobile Logo */}
            <motion.img
              src={MobileLogo}
              alt="RYM Grenergy"
              className={`block sm:hidden transition-all duration-500 object-contain ${isScrolled ? 'h-16 -my-3' : 'h-24 -my-5'
                }`}
              whileHover={{ scale: 1.05, filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))' }}
              whileTap={{ scale: 0.95 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <nav className="flex items-center space-x-1 sm:space-x-2 bg-zinc-900/40 border border-zinc-800/80 rounded-full px-2 py-1.5 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = activeTab === item.to;
                return (
                  <Link
                    key={item.name}
                    to={item.to}
                    className="relative px-5 py-2 text-sm font-medium tracking-wide transition-colors group"
                  >
                    <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-emerald-400' : 'text-zinc-400 group-hover:text-zinc-100'
                      }`}>
                      {item.name}
                    </span>

                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-emerald-500/[0.08] border border-emerald-500/30 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                        layoutId="navbar-active-tab"
                        transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                      />
                    )}

                    {/* Hover Glow */}
                    {!isActive && (
                      <div className="absolute inset-0 bg-white/[0.03] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center justify-end flex-shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="group flex w-[140px] h-[45px] bg-zinc-900 rounded-[40px] shadow-[0_3px_10px_rgba(16,185,129,0.15)] justify-between items-center border border-zinc-800 hover:border-emerald-500/50 hover:shadow-[0_8px_20px_rgba(16,185,129,0.3)] transition-all duration-300 pl-4 pr-1"
            >
              <span className="flex-1 h-full flex items-center justify-center text-white text-[0.8rem] font-semibold tracking-[1px] uppercase">
                Connect Now
              </span>
              <span className="w-[36px] h-[36px] bg-emerald-500 flex items-center justify-center rounded-full border-[2px] border-zinc-900">
                <svg
                  width="12"
                  height="14"
                  viewBox="0 0 16 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-all duration-[1.5s] group-hover:animate-[arrow_1s_linear_infinite] group-active:animate-[arrow_1s_linear_infinite]"
                >
                  <circle cx="1.61321" cy="1.61321" r="1.5" fill="black"></circle>
                  <circle cx="5.73583" cy="1.61321" r="1.5" fill="black"></circle>
                  <circle cx="5.73583" cy="5.5566" r="1.5" fill="black"></circle>
                  <circle cx="9.85851" cy="5.5566" r="1.5" fill="black"></circle>
                  <circle cx="9.85851" cy="9.5" r="1.5" fill="black"></circle>
                  <circle cx="13.9811" cy="9.5" r="1.5" fill="black"></circle>
                  <circle cx="5.73583" cy="13.4434" r="1.5" fill="black"></circle>
                  <circle cx="9.85851" cy="13.4434" r="1.5" fill="black"></circle>
                  <circle cx="1.61321" cy="17.3868" r="1.5" fill="black"></circle>
                  <circle cx="5.73583" cy="17.3868" r="1.5" fill="black"></circle>
                </svg>
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              className="relative p-2 text-zinc-300 hover:text-emerald-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </motion.div>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)', transition: { duration: 0.2 } }}
            className="absolute top-full left-0 w-full border-b border-zinc-800/80 bg-[#050505]/95 backdrop-blur-2xl shadow-2xl lg:hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-2">
              {navItems.map((item, i) => {
                const isActive = activeTab === item.to;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all ${isActive
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
                        }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="mt-8 flex justify-center"
              >
                <button
                  type="button"
                  onClick={() => { setIsMobileMenuOpen(false); navigate('/contact'); }}
                  className="group flex w-full max-w-[280px] h-[55px] bg-zinc-900 rounded-[40px] shadow-[0_5px_15px_rgba(16,185,129,0.2)] justify-between items-center border border-zinc-800 hover:border-emerald-500/50 hover:shadow-[0_10px_25px_rgba(16,185,129,0.4)] transition-all duration-300 pl-6 pr-1.5"
                >
                  <span className="flex-1 h-full flex items-center justify-center text-white text-[1rem] font-semibold tracking-[1.2px] uppercase">
                    Let's go!
                  </span>
                  <span className="w-[45px] h-[45px] bg-emerald-500 flex items-center justify-center rounded-full border-[3px] border-zinc-900">
                    <svg
                      width="16"
                      height="19"
                      viewBox="0 0 16 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-all duration-[1.5s] group-hover:animate-[arrow_1s_linear_infinite] group-active:animate-[arrow_1s_linear_infinite]"
                    >
                      <circle cx="1.61321" cy="1.61321" r="1.5" fill="black"></circle>
                      <circle cx="5.73583" cy="1.61321" r="1.5" fill="black"></circle>
                      <circle cx="5.73583" cy="5.5566" r="1.5" fill="black"></circle>
                      <circle cx="9.85851" cy="5.5566" r="1.5" fill="black"></circle>
                      <circle cx="9.85851" cy="9.5" r="1.5" fill="black"></circle>
                      <circle cx="13.9811" cy="9.5" r="1.5" fill="black"></circle>
                      <circle cx="5.73583" cy="13.4434" r="1.5" fill="black"></circle>
                      <circle cx="9.85851" cy="13.4434" r="1.5" fill="black"></circle>
                      <circle cx="1.61321" cy="17.3868" r="1.5" fill="black"></circle>
                      <circle cx="5.73583" cy="17.3868" r="1.5" fill="black"></circle>
                    </svg>
                  </span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>
        {`
              @keyframes arrow {
                  0% {
                      opacity: 0;
                      margin-left: 0px;
                  }
                  100% {
                      opacity: 1;
                      margin-left: 10px;
                  }
              }
          `}
      </style>
    </motion.header>
  );
};

export default Navbar;
