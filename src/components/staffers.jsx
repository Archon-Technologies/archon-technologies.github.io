import React from "react";
import Statelogo from "../assets/statelogo.png";
import Nistlogo from "../assets/nistlogo.png";
import Georgialogo from "../assets/georgialogo.png";

function Staffers() {
  return (
    <div className="max-w-6xl mx-auto px-4 my-16">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 py-6 justify-center">
        <span className="text-[15px] tracking-[0.2em] uppercase text-gray-900 text-center md:text-left">
          Built by former government staffers
        </span>
        <div className="flex items-center gap-8">
          <img src={Statelogo} alt="State Logo" className="h-14 w-auto object-contain" />
          <img src={Nistlogo} alt="NIST Logo" className="h-14 w-auto object-contain" />
          <img src={Georgialogo} alt="Georgia Logo" className="h-14 w-auto object-contain" />
        </div>
      </div>
    </div>
  );
}

export default Staffers;
