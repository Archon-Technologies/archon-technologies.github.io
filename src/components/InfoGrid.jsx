import React, { useEffect } from "react";
import stateImg from "../assets/indy_dot_art_fixed_dots.jpg";
import nasaImg from "../assets/dot_art_fixed_dots.jpg";

function InfoGrid() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, {
      threshold: 0.1
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    return () => {
      fadeElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="py-[2vw] px-4 md:px-8">
      <style>
        {`
          .fade-in {
            opacity: 0;
            transition: opacity 1.2s ease-in-out;
          }
          .show {
            opacity: 1;
          }
        `}
      </style>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 max-w-[94vw] md:max-w-[1200px] mx-auto">
        {/* Row 1 */}
        <div className="md:col-span-2 order-1 md:order-2 bg-[#1E1E1E] rounded-lg fade-in h-[500px] md:h-[280px]">
          <div className="relative w-full h-full">
            <img 
              src={nasaImg} 
              alt="NASA" 
              className="absolute inset-0 w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="md:col-span-3 order-2 md:order-1 bg-[#1E1E1E] rounded-lg fade-in h-[auto] md:h-[280px]">
          <div className="h-full px-8 py-12 md:py-8 flex flex-col justify-center">
            <h2 className="font-inter text-white text-[36px] md:text-[42px] font-light tracking-[-0.06em] mb-4 leading-tight">
              Why sell to federal?
            </h2>
            <p className="font-inter text-white text-xl tracking-[-0.06em] mb-6 leading-relaxed">
              The government's IT purchases account for 20% of the U.S. software market. Any defense contractor seeking to utilize third-party software must ensure that all downstream vendors are also FedRAMP compliant.
            </p>
            <button 
              onClick={() => window.location.href = 'https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd'} 
              className="font-inter bg-white text-black px-6 py-3 rounded tracking-[-0.06em] uppercase text-sm transition-colors duration-200 hover:bg-gray-200 w-fit"
            >
              Find your timeline
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="md:col-span-2 order-3 bg-[#1E1E1E] rounded-lg fade-in h-[500px] md:h-[280px]">
          <div className="relative w-full h-full">
            <img 
              src={stateImg} 
              alt="State" 
              className="absolute inset-0 w-full h-full object-cover object-[center_65%] rounded-lg"
            />
          </div>
        </div>

        <div className="md:col-span-3 order-4 bg-[#1E1E1E] rounded-lg fade-in h-[auto] md:h-[280px]">
          <div className="h-full px-8 py-12 md:py-8 flex flex-col justify-center">
            <h2 className="font-inter text-white text-[36px] md:text-[42px] font-light tracking-[-0.06em] mb-4 leading-tight">
              Becoming StateRAMP Compliant
            </h2>
            <p className="font-inter text-white text-xl tracking-[-0.06em] mb-6 leading-relaxed">
              Nearly 40 states require StateRAMP certification for all software vendors. StateRAMP requirements are nearly equivalent to FedRAMP and required to do business with these states. Learn more about what it takes to satisfy these requirements.
            </p>
            <button 
              onClick={() => window.location.href = 'https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd'} 
              className="font-inter bg-white text-black px-6 py-3 rounded tracking-[-0.06em] uppercase text-sm transition-colors duration-200 hover:bg-gray-200 w-fit"
            >
              Book a consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoGrid;