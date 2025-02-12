import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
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

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1300px] mx-auto px-4 mt-4">
        <nav className={`${
          isBlogPage ? "bg-gray-900/60 backdrop-blur-xl rounded-2xl transform transition-all duration-300" : 
          `transition-all duration-300 transform ${
            scrolled ? 
            "bg-gray-900/80 backdrop-blur-xl shadow-sm rounded-2xl translate-y-0 scale-100" : 
            "bg-transparent -translate-y-1 scale-[1.02]"
          }`
        }`}>
          <div className="px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
            <Link to="/" className="flex-shrink-0">
              <img 
                src={WordmarkWhite}
                className="h-8 md:h-10" 
                alt="Archon Logo" 
              />
            </Link>
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={toggleMenu}
            >
              <div className={`w-6 h-0.5 mb-1.5 transition-all bg-white ${isMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-6 h-0.5 mb-1.5 transition-all bg-white ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 transition-all bg-white ${isMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></div>
            </button>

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
                  Documentation
                </a>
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

          {/* Mobile menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-64' : 'max-h-0'
          } ${isBlogPage ? 'bg-gray-900/60 backdrop-blur-xl rounded-b-2xl' : scrolled ? 'bg-gray-900/80 backdrop-blur-xl rounded-b-2xl' : 'bg-black/80'}`}>
            <div className="px-4 py-2">
              <Link 
                to="/" 
                className={`block py-2 ${linkClasses('/')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/how-it-works" 
                className={`block py-2 ${linkClasses('/how-it-works')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                How It Works
              </Link>
              <a 
                href="https://archon.inc/docs" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`block py-2 ${linkClasses('/docs')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Documentation
              </a>
              <Link 
                to="/blog" 
                className={`block py-2 ${linkClasses('/blog')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <div className="py-2">
                <Button 
                  className={`w-full h-11 text-sm font-light tracking-wider uppercase flex items-center justify-center gap-2 ${
                    scrolled ? "bg-white text-navy-900 hover:bg-gray-100" : "bg-white text-black hover:bg-gray-100"
                  }`} 
                  url={NOTION_URL}
                >
                  <span className="mx-auto">GET STARTED</span>
                </Button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;