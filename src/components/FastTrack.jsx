import React from 'react';

function FastTrack() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center relative py-4 sm:py-6 md:py-[8vh] px-2 sm:px-3 md:px-4">
      <div className="max-w-[94vw] mx-auto text-center space-y-1 sm:space-y-1.5 md:space-y-2">
        <h2 className="font-inter text-[36px] sm:text-[48px] md:text-[60px] lg:text-[75px] tracking-[-0.06em] leading-tight">
          Certified, but 80% faster.
        </h2>
        <p className="font-inter text-[16px] sm:text-[18px] md:text-[20px] lg:text-[25px] tracking-[-0.06em] text-center max-w-[900px] mx-auto leading-tight">
          Using automation and process standardization, Archon is able to 
          ensure FedRAMP accreditation in months, not years.
        </p>
      </div>
      <div className="absolute bottom-0 w-full">
        <div className="mx-[1vw] sm:mx-[1.5vw] md:mx-[2vw] h-[1px] bg-[#8C8C8C]/50" />
      </div>
    </div>
  );
}

export default FastTrack;