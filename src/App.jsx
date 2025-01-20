import React from "react";
// import { Alert32Regular, Apps32Regular, AppsList24Regular, ContractUpRight32Regular, Door28Regular, Key32Regular, LockClosed32Regular, PeopleTeam32Regular, PlugConnected32Regular, Sparkle32Regular } from "@fluentui/react-icons"
// import Arch from "./assets/arch.svg"
import Archon from "./assets/archon.svg"
import Capitol from "./assets/capitol-render.png"
import Icon from "./assets/icon.svg"
import WordmarkBlack from "./assets/wordmark-black.svg"
import Wordmark from "./assets/wordmark.svg"
import Statelogo from "./assets/statelogo.png"
import Nistlogo from "./assets/nistlogo.png"
import Georgialogo from "./assets/georgialogo.png"
import Button from "./Button"
import ProductChip from "./ProductChip"

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";


function App() {

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-10 py-4 flex items-center">
          <div className="w-1/3">
            <img src={WordmarkBlack} className="h-8 md:h-10" alt="Archon Logo" />
          </div>
          <div className="w-1/3 flex justify-center">
            <a href="/why-archon" className="font-medium text-gray-600 hover:text-black transition-colors">
              Why Archon?
            </a>
          </div>
          <div className="w-1/3 flex justify-end">
            <Button url={NOTION_URL}>Get started now</Button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto p-10 w-screen pt-32">
        <section className="flex items-center md:h-[500px] h-[400px] justify-between relative">
          <div className="space-y-6">
            <p className="font-bold text-6xl">Get FedRAMP<br className="md:block hidden" />compliant in months</p>
            <p className="font text-3l">Our software platform directly integrates to your<br className="md:block hidden" /> codebase and automates the FedRAMP process.</p>
            <Button className="mt-2 bg-gray-200 hover:bg-gray-400 transition-colors" url={NOTION_URL}>Get started now</Button>
          </div>
          <div className="absolute -z-10 md:-right-24 -right-[200px] md:top-0 top-16 h-full flex items-center">
            <img src={Capitol} className="aspect-auto md:h-[450px] h-[300px] md:opacity-100 opacity-40 object-contain" />
          </div>
        </section>
      </div>
      <section className="flex items-center flex-col bg-black text-white">
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
          <p className="text-5xl font-bold mb-4 text-center">Save $1M and 10 months.</p>
          <p className="max-w-[600px] mb-4 mx-auto text-center"><b>Say that 10x faster.</b></p>
        </div>
        <div className="w-screen relative py-10">
          <div className="absolute top-1/2 w-full h-[1px] bg-white flex flex-col items-center justify-center md:pr-0 pr-10">
            <div className="md:max-w-[1200px] max-w-[360px] px-10 mb-0 w-screen flex">
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Plan and Integrate</p>
              </div>
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Begin your Audit</p>
              </div>
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Send to FedRAMP</p>
              </div>
              <div className="w-[33%] shrink-0 relative h-min self-end md:-left-10">
                <p className="md:text-2xl text-lg font-bold">ATO</p>
              </div>
            </div>
            <div className="md:max-w-[1200px] max-w-[360px] px-10 w-screen flex justify-between absolute">
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10 relative md:-left-10"></div>
            </div>
            <div className="md:max-w-[1200px] max-w-[360px] px-10 py-2 w-screen flex mt-5">
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 line-through -mb-1 text-lg">3-12 months</p>
                <div className="flex items-center justify-center space-x-1 ">
                  <img src={Icon} className="aspect-square h-5 content-baseline archon-icon-shadow-white" />
                  <p className="text-center font-bold text-shadow-white text-lg">1 week</p>
                </div>
              </div>
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 line-through -mb-1 text-lg">4-6 months</p>
                <div className="flex items-center justify-center space-x-1 ">
                  <img src={Icon} className="aspect-square h-5 content-baseline archon-icon-shadow-white" />
                  <p className="text-center font-bold text-shadow-white text-lg">2 months</p>
                </div>
              </div>
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 text-lg">3-8 months</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
          {/* <p className="max-w-[600px]"><b>Archon gets you to ATO faster and cheaper.</b> Get listed on the federal marketplace in as little as 6 months.</p> */}
        </div>
      </section>
      <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
        <section id="why-archon" className="my-8">
          <p className="text-5xl font-bold mb-4 text-center">Own your ATO.</p>
          <p className="max-w-[600px] mb-4 mx-auto text-center">
            Unlike other solutions which rely on significant change request (SCR) authority to accelerate the fedRAMP timeline, we don't cut corners—allowing you to own the ATO for your end product. This prevents vendor lock-in and expensive recurring platform fees.
          </p>
          
          <div className="w-[100%] mx-auto mt-8 rounded-xl bg-gradient-to-br from-black to-blue-950 p-8 md:p-20">
            <div className="flex items-center justify-between md:gap-20 gap-8 flex-col md:flex-row">
              <div className="w-full md:w-1/2">
                <div className="bg-black/50 rounded-lg p-4 md:p-6 font-mono">
                  <span className="typing-animation">
                    <span className="text-green-500">$</span> npm install @archon-inc/sdk
                  </span>
                </div>
              </div>
              <div className="w-full md:w-1/2 text-right">
                <h3 className="text-white text-4xl md:text-6xl font-bold mb-3 md:mb-5 text-center md:text-left">Instant integration.</h3>
                <p className="text-gray-300 text-center md:text-left">Your engineering team could integrate your codebase in a week to our SDK. Don't lose months of velocity learning the unwritten rules of FedRAMP.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="my-16 flex items-center justify-center flex-col">
          <p className="text-5xl font-bold mb-4 text-center">Built by former government staffers.</p>
          <div className="flex justify-center items-center md:gap-16 gap-1 mt-8">
            <img src={Statelogo} alt="State Logo" className="h-20 object-contain" />
            <img src={Nistlogo} alt="NIST Logo" className="h-20 object-contain" />
            <img src={Georgialogo} alt="Georgia Logo" className="h-20 object-contain" />
          </div>
        </section>
      </div>
      <section className="bg-black text-white">
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen flex md:flex-row flex-col justify-center items-center">
          <div className="space-y-5 flex flex-col items-center">
            <p className="text-5xl font-bold text-center">&gt;Inspire America&apos;s Future</p>
            <p className="text-center">Improve government efficiency and access a new market by bringing new technology to our nation.</p>
            <Button className={"mt-2"} url={NOTION_URL}>Get started now</Button>
          </div>
        </div>
      </section>
      
      <section className="bg-black text-white">
        <div className="max-w-[1200px] mx-auto p-10 w-screen">
          <div className="md:flex justify-between items-center">
            <div className="flex items-center">
              {/* <p className="text-lg text-[#7f7f7f]">
                We make FedRAMP compliance <br></br>
                cheaper and more accessible, <br></br>
                bringing innovation to government. <br></br>

              </p> */}
              <img src={Archon} alt="Archon Logo" className="h-16 mr-8 float-right" />
              <p className="text-left text-[#7f7f7f]">© 2025 Archon Technologies</p>
            </div>
            <div className="md:mt-0 md:mt-10 mt-5">

            <p className="text-2xl font-bold md:text-right">Contact</p>
              <p className="md:text-right">San Francisco, CA<br />
                (628) 268-5792<br />
                inquiries@getarchon.com</p>
            </div>
          </div>
        </div>
        <div className="flex justify-left items-center"></div>
      </section>
      </>
  )
}

export default App
