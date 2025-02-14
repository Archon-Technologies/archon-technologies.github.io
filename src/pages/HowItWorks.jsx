import React, { useState } from 'react';
import Header from '../components/Header';
import Button from '../Button';
import { shuffle } from 'txt-shuffle';
import Archon from '../assets/archon.svg';
import { motion } from 'framer-motion';

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

function HowItWorks() {
  const [showContent, setShowContent] = useState(true);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-inter">
      <div className="bg-[#0A0A0A]">
        <Header />
        
        <div className="max-w-[1200px] mx-auto p-6 md:p-10 pt-40 md:pt-48 pb-20">
          <motion.div 
            className="text-left max-w-3xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="font-mono text-gray-400 mb-2">// FEDRAMP ASSESSMENT</motion.div>
            
            <motion.div variants={itemVariants} className="mb-8">
              <h1 className="text-4xl md:text-5xl font-light mb-2 text-white">
                <span className="text-primary font-mono">&gt; </span>FedRAMP.breakdown()
              </h1>
              <div className="text-gray-400 font-mono text-sm">
                @params: government_sales = true;
              </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg p-6 mb-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
            >
              <div className="font-mono text-gray-300 mb-4">
                <span className="text-[#FFB23F]">const</span> <span className="text-[#61AFEF]">BLUF</span> = {`{`}
              </div>
              <div className="font-mono text-gray-200 ml-4">
                requirement: <span className="text-[#98C379]">"FedRAMP accreditation"</span>,<br/>
                comparison: <span className="text-[#98C379]">"Similar to SOC 2"</span>,<br/>
                standardCost: <span className="text-[#E5C07B]">$1.5-2M</span>,<br/>
                standardTimeline: <span className="text-[#E5C07B]">18-24</span>, <span className="text-gray-400">// months</span><br/>
                level: <span className="text-[#98C379]">"moderate"</span>
              </div>
              <div className="font-mono text-gray-300">{`}`};</div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-[#1a1a1a] to-black border border-primary/20 rounded-lg p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_20px_rgba(184,134,11,0.1)]"
            >
              <div className="font-mono text-[#98C379] mb-2">// ARCHON OPTIMIZATION</div>
              <div className="font-mono text-gray-200">
                timeline.reduce(<span className="text-[#E5C07B]">min(10 months)</span>); <span className="text-gray-400"></span><br/>
                costs.reduce(<span className="text-[#E5C07B]">min(1M), max(POS_INFINITY)</span>); <span className="text-gray-400">// USD</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-[5vh]">        <motion.div 
          className="relative max-w-3xl mx-auto pt-20"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className="absolute left-[20px] md:left-[28px] top-24 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
          
          <div className="space-y-16 md:space-y-24 relative">
            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">01</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(1)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Gap Assessment</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  <span className="text-gray-400">savings:</span> $40K
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  Archon completely eliminates the need for a gap assessment.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">02</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(2)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Implement Security Requirements</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  <span className="text-gray-400">savings:</span> $500K, 8 months
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  Arch's SDK cuts this step down to 1 week. This step is where you implement the NIST 800-53 controls.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">03</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(3)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Prep the System Security Plan (SSP)</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  <span className="text-gray-400">savings:</span> $400K, 3 months
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  Arch's policy tools cut this step down to 1 month. The SSP is an ~800 page document that explains how you implemented the NIST controls. A single mistake in this step can set your project timeline back by 3-6 months.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">04</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(4)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Get Audited</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  <span className="text-gray-400">savings:</span> $50K
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  A government-certified 3rd party auditor assesses your security package, and prepares a Security Assessment Report (SAR). This step takes 2-3 months.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">05</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(5)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Send Audit Report to FedRAMP Office</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  Final Step
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  The FedRAMP Project Management Office reviews the SAR, and checks the requirements one more time, before issuing a favorable determination.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-[#0A0A0A] rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(184,134,11,0.2)] z-10 relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]">
                  <span className="font-mono text-white group-hover:scale-110 transition-transform text-lg font-light">06</span>
                </div>
                <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-xl"></div>
              </div>
              <div className="flex-grow bg-gradient-to-br from-[#0A0A0A] to-[#151515] rounded-xl p-6 md:p-8 shadow-lg border border-gray-800/50 hover:border-primary/20 transition-colors duration-300">
                <div className="font-mono text-[#98C379] text-sm mb-3">process.step(6)</div>
                <h2 className="text-2xl font-light text-gray-100 mb-4">Continuous Monitoring</h2>
                <p className="font-mono text-[#E5C07B] mb-3">
                  Post-Accreditation
                </p>
                <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
                  Once FedRAMP accredited, you are expected to prepare regular Plan of Action & Milestone (POA&M) reports, and continuously monitor your system. Arch's platform includes both of these services for free.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-2xl mx-auto mt-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-2xl md:text-3xl font-light text-gray-800 mb-4"
          >
            Ready to accelerate your FedRAMP journey?
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-gray-600 mb-8"
          >
            Learn more about how Archon can help you achieve FedRAMP certification faster and more cost-effectively.
          </motion.p>
          <motion.div variants={itemVariants}>
            <a
              href={NOTION_URL}
              target="_blank"
              rel="noopener noreferrer" 
              className="font-inter bg-[#0A0A0A] text-white px-8 py-4 rounded tracking-[-0.06em] uppercase text-sm transition-all duration-200 hover:bg-gray-800 hover:scale-105 w-fit mx-auto flex items-center gap-2 shadow-lg"
            >
              View Full Breakdown ↗
            </a>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
}

export default HowItWorks; 