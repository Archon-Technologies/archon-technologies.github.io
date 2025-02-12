import React, { useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Button from "../Button";

function FourSteps() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const [sticky, setSticky] = React.useState(false);
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Only run sticky logic on desktop
    if (window.innerWidth >= 768 && containerRef.current && wrapperRef.current) {
      const container = containerRef.current;
      const wrapper = wrapperRef.current;
      const containerTop = container.offsetTop;
      const containerHeight = container.offsetHeight;
      const leftColumnHeight = container.querySelector('.left-column-content')?.offsetHeight || 0;
      
      // Calculate the point where we should stop sticking
      const stopStickingAt = containerTop + containerHeight - leftColumnHeight - 120; // Adjusted to match top offset

      if (latest >= containerTop - 24 && latest <= stopStickingAt) {
        setSticky(true);
      } else if (latest > stopStickingAt) {
        // Add absolute positioning at the bottom when scrolled too far
        setSticky('bottom');
      } else {
        setSticky(false);
      }
    }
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

    const elements = document.querySelectorAll('.fade-in-section, .step-card');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="relative mx-[2vw] py-[8vh] bg-white" ref={containerRef}>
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
          .step-card {
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .step-card.show {
            opacity: 1;
            transform: translateY(0);
          }
          .step-card {
            background: rgba(255, 255, 255, 0.95);
            border: 1px solid rgba(209, 213, 219, 0.3);
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          }
          .step-card:hover {
            background: rgba(255, 255, 255, 1);
            border-color: rgba(209, 213, 219, 0.5);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .sticky-container {
            position: sticky;
            top: 24px;
            height: fit-content;
          }
        `}
      </style>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left side - Text content */}
        <div className="md:w-[30%]" ref={wrapperRef}>
          <motion.div 
            className="fade-in-section left-column-content"
            style={{
              position: sticky === true ? "fixed" : sticky === 'bottom' ? "absolute" : "relative",
              top: sticky === true ? "120px" : sticky === 'bottom' ? "auto" : "auto",
              bottom: sticky === 'bottom' ? "55px" : "auto",
              width: "25vw",
            }}
          >
            <h2 className="font-inter text-[36px] sm:text-[48px] md:text-[55px] lg:text-[55px] tracking-[-0.06em] leading-tight mb-4">
              Four Steps to FedRAMP
            </h2>
            <p className="font-inter text-[16px] sm:text-[18px] md:text-[20px] lg:text-[25px] tracking-[-0.06em] text-gray-600 mb-6">
              Archon handles mandatory federal software compliance (called FedRAMP) so you don't have to.
            </p>
            <Link to="/how-it-works">
              <Button className="font-inter text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2 bg-gray-900 hover:bg-gray-800 text-gray-100 flex items-center gap-2">
                <span>LEARN MORE</span>
                <span className="font-sans">↗</span>
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Right side - Steps grid */}
        <div className="md:w-[80%]">
          <div className="flex flex-col gap-6">
            <div className="step-card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-4 mb-3">
                <span className="font-inter text-3xl font-light text-gray-400">01</span>
                <h3 className="font-inter text-[20px] md:text-[24px] tracking-[-0.06em] font-semibold">Integrate</h3>
              </div>
              <p className="font-inter text-[16px] md:text-[18px] tracking-[-0.06em] text-gray-600 ml-[52px]">
                Integrate Archon's SDK into your codebase. Our lightweight SDK automatically implements required security controls and monitoring capabilities with minimal configuration needed.
              </p>
            </div>

            <div className="step-card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-4 mb-3">
                <span className="font-inter text-3xl font-light text-gray-400">02</span>
                <h3 className="font-inter text-[20px] md:text-[24px] tracking-[-0.06em] font-semibold">Documentation</h3>
              </div>
              <p className="font-inter text-[16px] md:text-[18px] tracking-[-0.06em] text-gray-600 ml-[52px]">
                Use Archon's Policy Tools to accelerate your documentation. Our automated system generates and maintains required security documentation, saving months of manual work typically needed for compliance.
              </p>
            </div>

            <div className="step-card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-4 mb-3">
                <span className="font-inter text-3xl font-light text-gray-400">03</span>
                <h3 className="font-inter text-[20px] md:text-[24px] tracking-[-0.06em] font-semibold">Get Your Audit</h3>
              </div>
              <p className="font-inter text-[16px] md:text-[18px] tracking-[-0.06em] text-gray-600 ml-[52px]">
                Complete your security assessment with one of our approved third-party assessment organizations (3PAOs). We'll guide you through the process and help prepare all necessary evidence for a smooth audit.
              </p>
            </div>

            <div className="step-card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-4 mb-3">
                <span className="font-inter text-3xl font-light text-gray-400">04</span>
                <h3 className="font-inter text-[20px] md:text-[24px] tracking-[-0.06em] font-semibold">FedRAMP Review</h3>
              </div>
              <p className="font-inter text-[16px] md:text-[18px] tracking-[-0.06em] text-gray-600 ml-[52px]">
                Wait for the PMO (Program Management Office) to review your audit results. During this final phase, we'll handle any additional information requests and help expedite the approval process.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full">
        <div className="h-[1px] bg-[#8C8C8C]/50" />
      </div>
    </div>
  );
}

export default FourSteps;