import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button';
import WordmarkBlack from '../assets/wordmark-black.svg';
import Archon from '../assets/archon.svg';
import { shuffle } from 'txt-shuffle';

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

function HowItWorks() {
  const [headerText, setHeaderText] = useState('');
  const [subText, setSubText] = useState('');
  const [showBluf, setShowBluf] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);

  useEffect(() => {
    const animateText = async () => {
      // Start with empty strings
      setHeaderText('');
      setSubText('');
      setShowBluf(false);
      setShowTimeline(false);

      // Animate both texts simultaneously
      await Promise.all([
        shuffle({
          text: 'FedRAMP, broken down:',
          duration: 1.2,
          fps: 100,
          startText: '',
          onUpdate: (output) => setHeaderText(output)
        }),
        shuffle({
          text: 'So you want to sell to government. What do you do?',
          duration: 1.2,
          fps: 100,
          startText: '',
          onUpdate: (output) => setSubText(output)
        })
      ]);

      // Wait a moment before fading in the rest
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Fade in BLUF and timeline
      setShowBluf(true);
      setShowTimeline(true);
    };

    animateText();
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-4 flex items-center">
          <Link to="/" className="flex-shrink-0">
            <img src={WordmarkBlack} className="h-7 md:h-10" alt="Archon Logo" />
          </Link>
          <div className="hidden md:flex flex-1 justify-center">
            <Link to="/why-archon" className="text-gray-600 hover:text-gray-900 transition-colors">
              Why Archon?
            </Link>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <Link to="/why-archon" className="md:hidden text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Why Archon?
            </Link>
            <Button className="font-['Futura'] text-sm md:text-base px-3 md:px-4" url={NOTION_URL}>
              Get started
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto p-10 pt-32">
        <h1 className="text-5xl font-bold mb-8">{headerText}</h1>
        <p className="text-xl mb-8">{subText}</p>
        
        <div className={`transition-opacity duration-1000 ${showBluf ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-xl mb-12">
            <span className="font-bold">BLUF:</span> To sell software to government, you need FedRAMP accreditation (kind of like SOC 2). FedRAMP is a government-wide security standard that typically costs ~$1.4M and takes 16-18 months at the moderate level.<br/>
            <span className="font-bold text-[#B8860B]">Archon cuts the accreditation timeline by $1M+ and 10 months.</span>
          </p>
        </div>

        <div className={`relative max-w-3xl mx-auto transition-opacity duration-1000 ${showTimeline ? 'opacity-100' : 'opacity-0'}`}>
          {/* Timeline line */}
          <div className="absolute left-[20px] md:left-[28px] top-0 bottom-0 w-1 bg-gradient-to-b from-gray-900 to-gray-900"></div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-20">
            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(42,56,77)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">01</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Gap Assessment</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Archon: Saves $40K</p>
                <p className="text-base md:text-lg text-gray-600">Details: Archon completely eliminates the need for a gap assessment.</p>
              </div>
            </div>

            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(70,85,105)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">02</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Implement Security Requirements</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Archon: Saves $500K, 8 months</p>
                <p className="text-base md:text-lg text-gray-600">Details: Archon's SDK cuts this step down to 1 week. This step is where you implement the NIST 800-53 controls.</p>
              </div>
            </div>

            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(90,110,130)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">03</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Prep the System Security Plan (SSP)</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Archon: Saves $400K, 3 months</p>
                <p className="text-base md:text-lg text-gray-600">Details: Archon's policy tools cut this step down to 1 month. The SSP is an ~800 page document that explains how you implemented the NIST controls. A single mistake in this step can set your project timeline back by 3-6 months.</p>
              </div>
            </div>

            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(110,130,150)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">04</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Get Audited</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Archon: Saves $50K</p>
                <p className="text-base md:text-lg text-gray-600">Details: A government-certified 3rd party auditor assesses your security package, and prepares a Security Assessment Report (SAR). This step takes 2-3 months.</p>
              </div>
            </div>

            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(130,150,170)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">05</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Send Audit Report to FedRAMP Office</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Final Step</p>
                <p className="text-base md:text-lg text-gray-600">Details: The FedRAMP Project Management Office reviews the SAR, and checks the requirements one more time, before issuing a favorable determination.</p>
              </div>
            </div>

            <div className="relative flex gap-4 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(130,150,170)] rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 relative">
                  <span className="text-xl font-bold text-white">06</span>
                </div>
              </div>
              <div className="flex-grow bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Continuous Monitoring</h2>
                <p className="text-base md:text-lg text-gray-600 font-semibold mb-2">Post-Accreditation</p>
                <p className="text-base md:text-lg text-gray-600">Details: Once FedRAMP accredited, you are expected to prepare regular Plan of Action & Milestone (POA&M) reports, and continuously monitor your system. Archon's platform includes both of these services for free.</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="py-12"></div>

      <section className="bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto p-10 py-2 w-screen flex md:flex-row flex-col justify-center items-center relative">
          <div className="space-y-4 flex flex-col items-center relative mt-16">
            <p className="text-5xl font-bold text-center font-['Futura'] tracking-wider">
              <span className="text-[#B8860B]">&gt;</span>Inspire American Innovation
            </p>
            <p className="text-center text-gray-300 max-w-2xl">
              Improve government efficiency and contribute the latest innovations to our nation.
            </p>
            <Button className="font-['Futura'] bg-[#B8860B] hover:bg-[#8B6914] transition-colors" url={NOTION_URL}>
              Get started now
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white">
        <div className="max-w-[1200px] mx-auto p-10 w-screen">
          <div className="flex justify-center items-center">
            <div className="h-[2px] w-1/4 bg-[#B8860B]" />
            <div className="mx-4 w-6 h-6 border-2 border-[#B8860B] rotate-45" />
            <div className="h-[2px] w-1/4 bg-[#B8860B]" />
          </div>

          <div className="md:flex justify-between p-3 items-center">
            <div className="flex items-center">
              <img src={Archon} alt="Archon Logo" className="h-16 mr-8 float-right brightness-100" />
              <div className="flex flex-col">
                <p className="text-left text-gray-300 max-w-2xl">
                  We're on a mission to reshape the way our government uses software.
                </p>
                <p className="text-left text-gray-500">© 2025 Archon Technologies</p>
              </div>
            </div>

            <div className="md:mt-0 mt-10">
              <p className="text-2xl font-bold md:text-right font-['Futura']">Contact</p>
              <p className="md:text-right text-gray-300">
                San Francisco, CA<br />
                (628) 268-5792<br />
                inquiries@getarchon.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HowItWorks; 