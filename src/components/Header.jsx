import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import WordmarkWhite from "../assets/archon-white.png";
import WordmarkBlack from "../assets/wordmark-black.svg";
import Button from "../Button";

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white/90 backdrop-blur-xl shadow-sm" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <Link to="/" className="flex-shrink-0">
          <img 
            src={scrolled ? WordmarkBlack : WordmarkWhite} 
            className="h-8 md:h-10" 
            alt="Archon Logo" 
          />
        </Link>
        
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={toggleMenu}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-0.5 transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></div>
        </button>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8 md:gap-10">
          <div className="flex items-center gap-10 font-inter">
            <Link 
              to="/how-it-works" 
              className={`text-base font-medium hover:opacity-75 transition-all ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              How It Works
            </Link>
            <a 
              href="https://archon.inc/docs" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`text-base font-medium hover:opacity-75 transition-all ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              Documentation
            </a>
          </div>
          <Button 
            className={`h-11 px-8 text-sm font-light tracking-wider uppercase flex items-center justify-center ${
              scrolled ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-white text-black hover:bg-gray-100"
            }`} 
            url={NOTION_URL}
          >
            <span className="mx-auto">GET STARTED</span>
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isMenuOpen ? 'max-h-48' : 'max-h-0'
      } ${scrolled ? 'bg-white/90 backdrop-blur-xl' : 'bg-black/80'}`}>
        <div className="px-4 py-2">
          <Link 
            to="/how-it-works" 
            className={`block py-2 text-base font-medium hover:opacity-75 transition-all ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            How It Works
          </Link>
          <a 
            href="https://archon.inc/docs" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`block py-2 text-base font-medium hover:opacity-75 transition-all ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Documentation
          </a>
          <div className="py-2">
            <Button 
              className={`w-full h-11 text-sm font-light tracking-wider uppercase flex items-center justify-center ${
                scrolled ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-white text-black hover:bg-gray-100"
              }`} 
              url={NOTION_URL}
            >
              <span className="mx-auto">GET STARTED</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;