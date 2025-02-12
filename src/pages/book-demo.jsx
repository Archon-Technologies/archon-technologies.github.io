import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/footer';
import backgroundImage from '../assets/contact-bg.webp';

export default function BookDemo() {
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

  const compact = false;

  return (
    <div className="bg-white flex flex-col min-h-screen">
      <Header initialScrolled={true} />
      <main className="flex-grow">
        <section className="w-full p-[2vw] pt-36">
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
            className="w-full bg-cover bg-center bg-no-repeat relative min-h-[600px] overflow-hidden rounded-[10px]"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full py-16">
              {/* Headings */}
              <div className="fade-in-section">
                <h2 className={`font-inter ${compact ? 'text-[60px]' : 'text-[75px]'} tracking-[-6%] text-white`}>
                  Get Compliant in Days
                </h2>
                <p className={`${compact ? 'text-2xl mb-8' : 'text-[30px] mb-16'} tracking-[0.02em] max-w-3xl mt-1 text-white`}>
                  Deliver Software to the Government in Months
                </p>
              </div>

              {/* Form */}
              <form
                action="https://formspree.io/f/xovjnweo"
                method="POST"
                className="w-full max-w-[650px] space-y-6 px-4 fade-in-section"
              >
                {/* Name and Company */}
                <div className="flex flex-col space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full h-12 px-6 bg-white/10 backdrop-blur-sm border-2 border-white rounded-[12px] text-white placeholder:text-white focus:outline-none focus:border-white/80 transition-colors"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full h-12 px-6 bg-white/10 backdrop-blur-sm border-2 border-white rounded-[12px] text-white placeholder:text-white focus:outline-none focus:border-white/80 transition-colors"
                  />
                </div>

                {/* Email and Button */}
                <div className="flex gap-4 w-full">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="flex-1 h-12 px-6 bg-white/10 backdrop-blur-sm border-2 border-white rounded-[12px] text-white placeholder:text-white focus:outline-none focus:border-white/80 transition-colors"
                    required
                  />
                  <button
                    type="submit"
                    className="h-12 px-10 bg-white text-black rounded-md hover:bg-gray-100 transition-colors font-light tracking-wider uppercase font-inter whitespace-nowrap"
                  >
                    Book a Demo
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
} 