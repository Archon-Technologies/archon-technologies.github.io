import React from 'react';
import { Link } from 'react-router-dom';
import YComb from '../assets/ycomb.png';

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white">
      <div className="max-w-7xl mx-auto px-[2vw] py-16">
        <div className="flex flex-col space-y-12">
          {/* Top section with YC */}
          <div className="flex items-center space-x-3">
            <span className="text-white/70 text-sm">Backed by</span>
            <img src={YComb} alt="Y Combinator" className="h-5" />
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-8">
              <Link 
                to="/how-it-works" 
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                How it Works
              </Link>
              <Link 
                to="/documentation" 
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                Documentation
              </Link>
              <Link 
                to="/book-demo" 
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                Book a Demo
              </Link>
            </div>
          </div>

          {/* Bottom section with copyright and email */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 border-t border-white/10">
            <div className="text-white/70 font-inter text-sm mb-4 md:mb-0">
              © 2025 Archon Technologies
            </div>
            <div className="text-white/70 font-inter text-sm">
              Questions? Email{' '}
              <a 
                href="mailto:founders@archon.inc" 
                className="text-white hover:text-white/80 transition-colors"
              >
                founders@archon.inc
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
