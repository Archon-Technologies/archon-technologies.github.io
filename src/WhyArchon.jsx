import React, { useState } from 'react';
import Button from './Button';
import WordmarkBlack from "./assets/wordmark-black.svg";

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";

const ComparisonItem = ({ text, archon = true }) => (
  <div className={`flex items-center gap-3 p-4 ${archon ? 'bg-blue-50' : 'bg-gray-50'} rounded-lg mb-3`}>
    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${archon ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
      {archon ? '✓' : '×'}
    </div>
    <span className={archon ? 'text-blue-900' : 'text-gray-600'}>{text}</span>
  </div>
);

function WhyArchon() {
  const [isPricingExpanded, setIsPricingExpanded] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-10 py-4 flex items-center justify-between">
          <a href="/">
            <img src={WordmarkBlack} className="h-8 md:h-10" alt="Archon Logo" />
          </a>
          <div className="flex items-center gap-10">
            <Button url={NOTION_URL}>Get started now</Button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto p-10 pt-32">
        <h1 className="text-5xl font-['Futura'] font-bold text-center mb-16">We build partnerships for the long run.</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-400 mb-8">Competitors</h2>
            <ComparisonItem text="Long integration times (3-12 months)" archon={false} />
            <ComparisonItem text="Inherited ATO and SCR process prevents platform switching." archon={false} />
            <ComparisonItem text="Manual security control implementation" archon={false} />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-600 mb-8">Archon</h2>
            <ComparisonItem text="Quick integration (1 week)" />
            <ComparisonItem text="We never take ownership of your product." />
            <ComparisonItem text="Automated security controls + white glove experience" />
          </div>
        </div>
        

        {/* If a vendor says they'll give you FedRAMP in 90 days, it means they're giving you a a 'sub-ATO.' You have no freedom to move  */}

        <div className="mt-24 mb-16">
          <button
            onClick={() => setIsPricingExpanded(!isPricingExpanded)}
            className={`mx-auto block transition-all duration-500 ${
              isPricingExpanded ? 'mb-16' : 'hover:scale-105'
            }`}
          >
            <div className="wave-bg text-white px-12 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-center">
                  Transparent pricing. Always.
                </h2>
                <p className="text-blue-200 text-center mt-2">
                  {isPricingExpanded ? 'Click to collapse' : 'View full breakdown'}
                </p>
              </div>
            </div>
          </button>

          <div
            className={`transition-all duration-700 ease-in-out overflow-hidden ${
              isPricingExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            {/* Timeline */}
            <div className="relative mt-16">
              {/* Timeline items */}
              <div className="timeline-scroll">
                <div className="flex gap-6 relative py-8 px-4">
                  {/* Gap Assessment */}
                  <div className="timeline-item">
                    <p className="text-sm font-medium text-center mb-3">Gap Assessment</p>
                    <div className="bg-white rounded-xl p-3 shadow-md relative">
                      <div className="absolute right-0 top-1/2 transform translate-x-[140%] -translate-y-1/2 text-3xl font-bold text-blue-500 z-10 select-none">›</div>
                      <div className="space-y-2">
                        <div>
                          <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                          <p className="text-lg font-bold text-gray-500">$35-50K</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-blue-600">Archon</h3>
                          <p className="text-lg font-bold text-blue-500">$0</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Advisory Fee */}
                  <div className="timeline-item">
                    <p className="text-sm font-medium text-center mb-3">Advisory + Engineering Fee</p>
                    <div className="bg-white rounded-xl p-3 shadow-md relative">
                      <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-blue-500 z-10 select-none">›</div>
                      <div className="space-y-2">
                        <div>
                          <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                          <p className="text-lg font-bold text-gray-500">$500-900K</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-blue-600">Archon</h3>
                          <p className="text-lg font-bold text-blue-500">$70K</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Audit Fee */}
                  <div className="timeline-item">
                    <p className="text-sm font-medium text-center mb-3">Audit Fee</p>
                    <div className="bg-white rounded-xl p-3 shadow-md relative">
                      <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-blue-500 z-10 select-none">›</div>
                      <div className="space-y-2">
                        <div>
                          <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                          <p className="text-lg font-bold text-gray-500">$260K</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-blue-600">Archon</h3>
                          <p className="text-lg font-bold text-blue-500">$220K</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Annual Audit */}
                  <div className="timeline-item">
                    <p className="text-sm font-medium text-center mb-3">Annual Audit</p>
                    <div className="bg-white rounded-xl p-3 shadow-md relative">
                      <div className="absolute right-0 top-1/2 transform translate-x-[150%] -translate-y-1/2 text-3xl font-bold text-blue-500 z-10 select-none">›</div>
                      <div className="space-y-2">
                        <div>
                          <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                          <p className="text-lg font-bold text-gray-500">$220K/yr</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-blue-600">Archon</h3>
                          <p className="text-lg font-bold text-blue-500">$170K/yr</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Continuous Monitoring */}
                  <div className="timeline-item">
                    <p className="text-sm font-medium text-center mb-3">Platform Fee</p>
                    <div className="bg-white rounded-xl p-3 shadow-md relative">
                      <div className="space-y-2">
                        <div>
                          <h3 className="text-xs font-bold text-gray-400">Consultants</h3>
                          <p className="text-lg font-bold text-gray-500">$300K/yr</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-blue-600">Archon</h3>
                          <p className="text-lg font-bold text-blue-500">~$150K/yr</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Year-by-Year Summary */}
            <div className="mt-32 border-t-2 border-gray-100 pt-12">
              <h3 className="text-2xl font-bold text-center mb-12">Total Cost Comparison</h3>
              <div className="flex gap-8 justify-center">
                <div className="flex-1 max-w-xl bg-gray-50 rounded-xl p-6">
                  <div>
                    <h4 className="text-xl font-bold mb-2">Year 1</h4>
                    <div className="flex gap-8">
                      <div>
                        <p className="text-gray-500 font-medium">Consultants</p>
                        <p className="text-3xl font-bold text-gray-500">$1.3M</p>
                      </div>
                      <div>
                        <p className="text-blue-600 font-medium">Archon</p>
                        <p className="text-3xl font-bold text-blue-500">$290K</p>
                      </div>
                    </div>
                    <p className="text-sm text-blue-600 mt-2">No conmon/platform fees until you win a contract</p>
                    <div className="text-2xl font-bold text-green-500 mt-4">
                      Save $1.01M
                    </div>
                  </div>
                </div>

                <div className="flex-1 max-w-xl bg-gray-50 rounded-xl p-6">
                  <div>
                    <h4 className="text-xl font-bold mb-2">Year 2</h4>
                    <div className="flex gap-8">
                      <div>
                        <p className="text-gray-500 font-medium">Consultants</p>
                        <p className="text-3xl font-bold text-gray-500">$550K</p>
                      </div>
                      <div>
                        <p className="text-blue-600 font-medium">Archon</p>
                        <p className="text-3xl font-bold text-blue-500">$320K</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-500 mt-4">
                      Save $230K/yr
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Don't lose months of velocity learning the unwritten rules of FedRAMP. 
            Get to market faster with complete ownership of your ATO.
          </p>
          <Button url={NOTION_URL}>Get started now</Button>
        </div>
      </div>
    </>
  );
}

export default WhyArchon; 