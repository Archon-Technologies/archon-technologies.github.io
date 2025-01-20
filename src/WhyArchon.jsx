import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import Button from './Button';
import WordmarkBlack from "./assets/wordmark-black.svg";
import Archon from "./assets/archon.svg";
import { shuffle } from 'txt-shuffle';

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

const ComparisonItem = ({ text, archon = true }) => (
  <div className={`flex items-center gap-3 p-4 ${archon ? 'bg-gray-100' : 'bg-gray-100'} rounded-lg mb-3`}>
    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${archon ? 'bg-[#B8860B] text-white' : 'bg-gray-300 text-gray-600'}`}>
      {archon ? '✓' : '×'}
    </div>
    <span className={archon ? 'text-gray-600' : 'text-gray-600'}>{text}</span>
  </div>
);

function WhyArchon() {
  const shuffleRef = useRef(null);
  const [currentText, setCurrentText] = useState('winners.');
  const texts = ['winners.', 'partnerships.'];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % texts.length;
      const nextText = texts[currentIndex];
      
      shuffle({
        text: nextText,
        duration: 0.5,
        fps: 100,
        onUpdate: (output) => setCurrentText(output)
      });
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-10 py-4 flex items-center justify-between">
          <Link to="/">
            <img src={WordmarkBlack} className="h-8 md:h-10" alt="Archon Logo" />
          </Link>
          <div className="flex items-center gap-10">
            <Button className="font-['Futura']" url={NOTION_URL}>Get started now</Button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto p-10 pt-32">
        <h1 className="md:text-5xl text-4xl font-['Futura'] font-bold text-center mb-16 text-gray-900">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2">
            <span>We build long-term{' '}</span>
            <div className="scramble-text text-gray-900">{currentText}</div>
          </div>
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-700 mb-8">Competitors</h2>
            <ComparisonItem text="Long integration times (3-12 months)" archon={false} />
            <ComparisonItem text="Inherited ATO and SCR process prevents platform switching." archon={false} />
            <ComparisonItem text="Manual security control implementation" archon={false} />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Archon</h2>
            <ComparisonItem text="Quick integration (1 week)" archon={true} />
            <ComparisonItem text="We never take ownership of your product." archon={true} />
            <ComparisonItem text="Automated security controls + white-glove experience" archon={true} />
          </div>
        </div>

        {/* Automated Solutions Comparison */}
        <div className="mt-12">
          <div className="max-w-5xl">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Archon over other automated solutions?
            </h2>
            <p className="text-gray-600 text-lg">
            While other platforms use inherited ATOs to offer faster market entry (3-4 months) and lower upfront costs, you cannot switch platforms as an inheritor without losing your FedRAMP status. 
            These companies charge minimal onboarding fees but charge high platform fees ($500K+) afterwards, since you're not allowed to switch providers. Archon's higher initial investment becomes more cost-effective after 14 months and lets you keep your FedRAMP status regardless of platform changes.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Hidden FedRAMP Moderate Costs:
            </h2>
          <div className="timeline-scroll">
            <div className="flex gap-6 relative py-200 px-4">
              {/* Gap Assessment */}
              <div className="timeline-item">
                <p className="text-sm font-medium text-center mb-3">Gap Assessment</p>
                <div className="bg-gray-800 rounded-xl p-3 shadow-md relative">
                  <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-[#B8860B] z-10 select-none">›</div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                      <p className="text-lg font-bold text-gray-300">$35-50K</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Archon</h3>
                      <p className="text-lg font-bold text-gray-300">$0</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advisory Fee */}
              <div className="timeline-item">
                <p className="text-sm font-medium text-center mb-3">Advisory + Engineering Fee</p>
                <div className="bg-gray-800 rounded-xl p-3 shadow-md relative">
                  <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-[#B8860B] z-10 select-none">›</div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                      <p className="text-lg font-bold text-gray-300">$500-900K</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Archon</h3>
                      <p className="text-lg font-bold text-gray-300">$60K</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Audit Fee */}
              <div className="timeline-item">
                <p className="text-sm font-medium text-center mb-3">Audit Fee</p>
                <div className="bg-gray-800 rounded-xl p-3 shadow-md relative">
                  <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-[#B8860B] z-10 select-none">›</div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                      <p className="text-lg font-bold text-gray-300">$260K</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Archon</h3>
                      <p className="text-lg font-bold text-gray-300">$230K</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Annual Audit */}
              <div className="timeline-item">
                <p className="text-sm font-medium text-center mb-3">Annual Audit</p>
                <div className="bg-gray-800 rounded-xl p-3 shadow-md relative">
                  <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-[#B8860B] z-10 select-none">›</div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                      <p className="text-lg font-bold text-gray-300">$220K/yr</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Archon</h3>
                      <p className="text-lg font-bold text-gray-300">$170K/yr</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Continuous Monitoring */}
              <div className="timeline-item">
                <p className="text-sm font-medium text-center mb-3">Platform Fee</p>
                <div className="bg-gray-800 rounded-xl p-3 shadow-md relative">
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                      <p className="text-lg font-bold text-gray-300">$300K/yr</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400">Archon</h3>
                      <p className="text-lg font-bold text-gray-300">~$150K/yr</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Year-by-Year Summary */}
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-4 text-center">Total Cost Comparison</h3>
          <div className="space-y-4 flex flex-col items-center">
            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-3xl">
              <div className="w-full md:w-20 text-center md:text-right">
                <h4 className="text-xl font-bold">Year 1</h4>
              </div>
              <div className="flex items-baseline gap-2 w-full md:w-48 justify-center md:justify-start">
                <span className="text-gray-500 font-medium">Them</span>
                <span className="text-2xl font-bold text-gray-500">$1.3M</span>
              </div>
              <div className="flex items-baseline gap-2 w-full md:w-48 justify-center md:justify-start">
                <span className="text-gray-500 font-medium">Us</span>
                <span className="text-2xl font-bold text-gray-500">$290K</span>
              </div>
              <div className="text-gray-500 text-2xl text-center md:text-left"><b>Save $1M Y1</b></div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-3xl">
              <div className="w-full md:w-20 text-center md:text-right">
                <h4 className="text-xl font-bold">Year 2+</h4>
              </div>
              <div className="flex items-baseline gap-2 w-full md:w-48 justify-center md:justify-start">
                <span className="text-gray-500 font-medium">Them</span>
                <span className="text-2xl font-bold text-gray-500">$550K/yr</span>
              </div>
              <div className="flex items-baseline gap-2 w-full md:w-48 justify-center md:justify-start">
                <span className="text-gray-500 font-medium">Us</span>
                <span className="text-2xl font-bold text-gray-500">$320K/yr</span>
              </div>
              <div className="text-gray-500 text-2xl text-center md:text-left"><b>Save $230K/yr Y2+</b></div>
            </div>
          </div>
          <p className="text-3xl text-[#B8860B] mt-3 text-center"><b>Archon partners save $1M+ in the first year, and $230K+ annually in following years.</b></p>
        </div>
      </div>

      {/* Footer with art deco–inspired golden lines */}
      <section className="bg-gray-900 text-white">
      <section className="bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto p-10 py-2 w-screen flex md:flex-row flex-col justify-center items-center relative">
          <div className="space-y-4 flex flex-col items-center relative mt-16">
            <p className="text-5xl font-bold text-center font-['Futura'] tracking-wider">
              <span className="text-[#B8860B]">&gt;</span>Inspire American Innovation
            </p>
            <Button className="font-['Futura'] bg-[#B8860B] hover:bg-[#8B6914] transition-colors" url={NOTION_URL}>
              Get started now
            </Button>
          </div>
        </div>
      </section>
        <div className="max-w-[1200px] mx-auto p-10 w-screen">
        {/* Art deco golden lines */}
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
                  We're on a mission to reshape the way the government uses software.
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

export default WhyArchon; 