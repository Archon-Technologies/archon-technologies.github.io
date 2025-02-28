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
              <a 
                href="https://archon.inc/docs/Getting%20Started/Overview"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                Documentation
              </a>
              <Link
                to="/blog"
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                Blog
              </Link>
              <a 
                href="https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-colors font-inter"
              >
                Book a Demo
              </a>
            </div>
          </div>

          {/* Bottom section with contact info */}
          <div className="flex flex-col md:flex-row md:justify-between pt-8 border-t border-white/10">
            <div className="space-y-4 mb-6 md:mb-0">
              <div className="text-white/70 font-inter text-sm">
                © 2025 Archon Technologies
              </div>
              <div className="text-white/70 font-inter text-sm">
                We're on a mission to reshape the way our government uses software.
              </div>
              <div className="mt-4">
                <Link 
                  to="/privacy-policy" 
                  className="text-white/50 hover:text-white/80 transition-colors font-inter text-sm"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-white font-inter text-sm font-medium">Contact</h3>
              <div className="text-white/70 font-inter text-sm">San Francisco, CA</div>
              <a 
                href="tel:+16282685792" 
                className="block text-white/70 hover:text-white/80 transition-colors font-inter text-sm"
              >
                (628) 268-5792
              </a>
              <a 
                href="mailto:inquiries@archon.inc" 
                className="block text-white/70 hover:text-white/80 transition-colors font-inter text-sm"
              >
                inquiries@archon.inc
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
