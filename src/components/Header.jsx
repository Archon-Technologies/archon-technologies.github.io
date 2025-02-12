import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import WordmarkWhite from "../assets/archon-white.png";
import WordmarkBlack from "../assets/wordmark-black.svg";
import Button from "../Button";

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

function Header({ initialScrolled = false }) {
  const [scrolled, setScrolled] = useState(initialScrolled);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isBlogPage = location.pathname.startsWith('/blog');

  useEffect(() => {
    if (initialScrolled) return;

    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [initialScrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActivePath = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const linkClasses = (path) => `
    text-base
    relative 
    transition-all
    duration-200
    ${scrolled ? 
      isActivePath(path) ? "text-white font-bold border-b-2 border-white" : "text-gray-300 hover:text-white hover:font-bold" 
      : 
      isActivePath(path) ? "text-white font-bold border-b-2 border-white" : "text-gray-300 hover:text-white hover:font-bold"
    }
  `;

  const menuVariants = {
    closed: {
      opacity: 0,
      y: "100%",
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    open: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  const menuItemVariants = {
    closed: { 
      opacity: 0,
      y: 20
    },
    open: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      }
    })
  };

  const overlayVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className={`${isMenuOpen ? 'max-w-none px-0 mt-0' : 'max-w-[1300px] mx-auto px-4 mt-4'}`}>
        <nav className={`${
          isMenuOpen ? 'bg-transparent' :
          isBlogPage ? "bg-gray-900/60 backdrop-blur-xl rounded-2xl transform transition-all duration-300" : 
          `transition-all duration-300 transform ${
            scrolled ? 
            "bg-gray-900/80 backdrop-blur-xl shadow-lg rounded-2xl translate-y-0 scale-100" : 
            "bg-transparent -translate-y-1 scale-[1.02]"
          }`
        }`}>
          <div className={`${isMenuOpen ? 'px-0' : 'px-4 sm:px-6 lg:px-8'} py-6 flex items-center justify-between`}>
            <Link to="/" className="flex-shrink-0">
              <img 
                src={WordmarkWhite}
                className="h-8 md:h-10" 
                alt="Archon Logo" 
              />
            </Link>
            
            {/* Updated Mobile menu button */}
            <motion.button
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
              onClick={toggleMenu}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-6 flex flex-col items-center justify-center">
                <motion.div
                  animate={{
                    rotate: isMenuOpen ? 45 : 0,
                    y: isMenuOpen ? 8 : 0
                  }}
                  className="w-6 h-0.5 bg-white mb-1.5 origin-center"
                  transition={{ duration: 0.2 }}
                />
                <motion.div
                  animate={{
                    opacity: isMenuOpen ? 0 : 1
                  }}
                  className="w-6 h-0.5 bg-white mb-1.5"
                  transition={{ duration: 0.2 }}
                />
                <motion.div
                  animate={{
                    rotate: isMenuOpen ? -45 : 0,
                    y: isMenuOpen ? -8 : 0
                  }}
                  className="w-6 h-0.5 bg-white"
                  transition={{ duration: 0.2 }}
                />
              </div>
            </motion.button>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-8 md:gap-10">
              <div className="flex items-center gap-10 font-inter">
                <Link 
                  to="/how-it-works" 
                  className={`text-base relative transition-all duration-200 ${
                    isBlogPage ? 
                      isActivePath('/how-it-works') ? "text-white font-bold border-b-2 border-white" : "text-gray-300 hover:text-white hover:font-bold"
                      :
                      linkClasses('/how-it-works')
                  }`}
                >
                  How It Works
                </Link>
                <Link 
                  to="/blog" 
                  className={`text-base relative transition-all duration-200 ${
                    isBlogPage ? 
                      isActivePath('/blog') ? "text-white font-bold border-b-2 border-white" : "text-gray-300 hover:text-white hover:font-bold"
                      :
                      linkClasses('/blog')
                  }`}
                >
                  Blog
                </Link>
                <a 
                  href="https://archon.inc/docs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`text-base relative transition-all duration-200 ${
                    isBlogPage ? 
                      isActivePath('/docs') ? "text-white font-bold border-b-2 border-white" : "text-gray-300 hover:text-white hover:font-bold"
                      :
                      linkClasses('/docs')
                  }`}
                >
                  Docs
                </a>
              </div>
              <Button 
                className={`h-11 px-8 text-sm font-light tracking-wider uppercase flex items-center justify-center gap-2 ${
                  scrolled ? "bg-white text-navy-900 hover:bg-gray-100" : "bg-white text-black hover:bg-gray-100"
                }`} 
                url={NOTION_URL}
              >
                <span className="mx-auto">GET STARTED</span>
              </Button>
            </div>
          </div>

          {/* Updated Full Screen Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <>
                {/* Fixed Background */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed top-0 left-0 w-screen h-screen bg-[#1E1E1E] z-[99]"
                  style={{ 
                    position: 'fixed', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    bottom: 0,
                    height: '100dvh',
                    transform: 'translateX(0)',
                    margin: 0,
                    padding: 0
                  }}
                />

                {/* Content Layer */}
                <motion.div
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={menuVariants}
                  className="fixed top-0 left-0 right-0 h-screen z-[100] md:hidden"
                  style={{ 
                    height: '100dvh',
                    transform: 'translateX(0)',
                    margin: 0,
                    padding: 0
                  }}
                >
                  {/* Header Section */}
                  <div className="relative px-6 pt-8 pb-6 flex items-center justify-between border-b border-white/10">
                    <Link to="/" className="flex-shrink-0" onClick={() => setIsMenuOpen(false)}>
                      <img 
                        src={WordmarkWhite}
                        className="h-8" 
                        alt="Archon Logo" 
                      />
                    </Link>
                    <motion.button
                      className="relative w-10 h-10 flex items-center justify-center"
                      onClick={toggleMenu}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="w-6 flex flex-col items-center justify-center">
                        <motion.div
                          animate={{
                            rotate: 45,
                            y: 8
                          }}
                          className="w-6 h-0.5 bg-white mb-1.5 origin-center"
                          transition={{ duration: 0.2 }}
                        />
                        <motion.div
                          animate={{
                            opacity: 0
                          }}
                          className="w-6 h-0.5 bg-white mb-1.5"
                          transition={{ duration: 0.2 }}
                        />
                        <motion.div
                          animate={{
                            rotate: -45,
                            y: -8
                          }}
                          className="w-6 h-0.5 bg-white"
                          transition={{ duration: 0.2 }}
                        />
                      </div>
                    </motion.button>
                  </div>

                  {/* Content Section */}
                  <div className="relative flex flex-col justify-end mt-8" style={{ height: 'calc(100dvh - 96px)' }}>
                    <div className="px-6 space-y-8 pb-10">
                      {[
                        { path: '/', label: 'Home' },
                        { path: '/how-it-works', label: 'How It Works' },
                        { path: 'https://archon.inc/docs', label: 'Docs', external: true },
                        { path: '/blog', label: 'Blog' }
                      ].map(({ path, label, external }, i) => (
                        <motion.div
                          key={path}
                          custom={i}
                          variants={menuItemVariants}
                        >
                          {external ? (
                            <a
                              href={path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-2xl font-medium text-white/90 hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {label}
                            </a>
                          ) : (
                            <Link
                              to={path}
                              className="block text-2xl font-medium text-white/90 hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {label}
                            </Link>
                          )}
                        </motion.div>
                      ))}
                      
                      <motion.div
                        variants={menuItemVariants}
                        custom={4}
                        className="pt-8"
                      >
                        <Button
                          className="w-full h-14 text-base font-medium tracking-wider uppercase flex items-center justify-center bg-white text-navy-900 hover:bg-gray-100 transition-colors rounded-xl"
                          url={NOTION_URL}
                        >
                          <span className="mx-auto">Get Started</span>
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </div>
  );
}

export default Header;