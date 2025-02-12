import React, { useState, useEffect } from 'react';
import backgroundImage from '../assets/contact-bg.webp'; // Make sure to add your background image

export default function Contact({ compact }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '50px'
    });

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className={`w-full ${compact ? 'p-0' : 'px-4 py-[2vw]'}`}>
      <div className="max-w-[1200px] mx-auto">
        <style>
          {`
            .fade-in-section {
              opacity: 0;
              transform: translateY(20px);
              transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .fade-in-section.show {
              opacity: 1;
              transform: translateY(0);
            }
          `}
        </style>
        <div 
          className={`w-full bg-cover bg-center bg-no-repeat relative ${
            compact ? 'h-[600px]' : 'h-[650px] md:min-h-[700px]'
          } overflow-hidden rounded-[10px] flex items-center`}
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center w-full text-center text-white px-4">
            {/* Headings */}
            <div className="fade-in-section mb-8">
              <h2 className={`font-inter ${
                compact 
                  ? 'text-[36px] md:text-[48px] lg:text-[60px]' 
                  : 'text-[42px] md:text-[60px] lg:text-[75px]'
              } leading-[1.1] tracking-[-0.02em] text-white mb-3`}>
                Get Compliant in Days
              </h2>
              <p className={`${
                compact 
                  ? 'text-base md:text-xl lg:text-2xl' 
                  : 'text-lg md:text-2xl lg:text-[30px]'
              } tracking-[0.02em] max-w-2xl md:max-w-3xl mx-auto text-white/90`}>
                Deliver Software to the Government in Months
              </p>
            </div>

            {/* Form */}
            <form
              action="https://formspree.io/f/xovjnweo"
              method="POST"
              className="w-full max-w-[550px] md:max-w-[650px] space-y-4 px-4 fade-in-section"
            >
              {/* Name and Company */}
              <div className="flex flex-col space-y-3 md:space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-11 md:h-12 px-4 md:px-6 bg-white/10 backdrop-blur-sm border border-white/80 rounded-[8px] md:rounded-[12px] text-[15px] md:text-base text-white placeholder:text-white/80 focus:outline-none focus:border-white transition-colors"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full h-11 md:h-12 px-4 md:px-6 bg-white/10 backdrop-blur-sm border border-white/80 rounded-[8px] md:rounded-[12px] text-[15px] md:text-base text-white placeholder:text-white/80 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              {/* Email and Button */}
              <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full">
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 md:h-12 px-4 md:px-6 bg-white/10 backdrop-blur-sm border border-white/80 rounded-[8px] md:rounded-[12px] text-[15px] md:text-base text-white placeholder:text-white/80 focus:outline-none focus:border-white transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-full md:w-auto h-11 md:h-12 px-6 md:px-10 bg-white text-black rounded-[6px] md:rounded-md hover:bg-gray-100 transition-colors font-medium text-[15px] md:text-base tracking-wide uppercase font-inter whitespace-nowrap"
                >
                  Book a Demo
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
