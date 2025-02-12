import React, { useState, useEffect, useRef } from "react";
import { Helmet } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HeroSection from "./components/hero.tsx";
import Header from "./components/Header";
import Staffers from "./components/staffers";
import InfoGrid from "./components/InfoGrid";
import FastTrack from "./components/FastTrack";
import FourSteps from "./components/FourSteps";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import HowItWorks from './pages/HowItWorks';
import BookDemo from './pages/book-demo';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [email, setEmail] = useState("");
  const [videoLoaded, setVideoLoaded] = useState(false);
  // Instead of updating opacity continuously, we trigger a fade-out once scrolling starts.
  const [fadeOut, setFadeOut] = useState(false);
  const videoRef = useRef(null);

  // Video autoplay setup remains the same.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let mounted = true;

    const handleCanPlay = () => {
      if (!mounted) return;
      setVideoLoaded(true);

      // Attempt to play immediately.
      video.play().catch((error) => {
        console.warn("Video autoplay failed:", error);
        const playVideo = () => {
          video.play();
          document.removeEventListener("click", playVideo);
        };
        document.addEventListener("click", playVideo);
      });
    };

    // Set attributes that help with autoplay on mobile devices.
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.muted = true;

    video.addEventListener("canplay", handleCanPlay);
    video.load();

    return () => {
      mounted = false;
      if (video) {
        video.removeEventListener("canplay", handleCanPlay);
        video.pause();
      }
    };
  }, []);

  // Listen for window scroll and trigger the fade-out once the threshold is passed.
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && !fadeOut) {
        setFadeOut(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fadeOut]);

  return (
<<<<<<< Updated upstream
=======
<<<<<<< Updated upstream
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-4 flex items-center justify-between">
          <Link to="/" className="flex-shrink-0">
            <img src={WordmarkBlack} className="h-5 md:h-10" alt="Archon Logo" />
          </Link>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-2 md:gap-4">
              <Link to="/how-it-works" className="text-xs md:text-base text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-900 transition-all">
                How Archon Works
              </Link>
              <a href="https://archon.inc/docs" target="_blank" rel="noopener noreferrer" 
                 className="text-xs md:text-base text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-900 transition-all">
                Docs
              </a>
            </div>
            <Button className="text-xs md:text-base px-2 md:px-4 whitespace-nowrap" url={NOTION_URL}>
              Get started
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-2 mt-24">
        {/* Header section */}
        <div className="mb-2">
          <div className="mb-2 flex justify-center">
            <div className="bg-gray-100 rounded-lg px-4 py-1 inline-flex items-center gap-2">
              <span className="text-sm text-gray-600">Backed by</span>
              <img src={YComb} alt="Y Combinator" className="h-5" />
            </div>
          </div>

          
          <h1 className="text-center text-6xl md:text-7xl font-bold py-2">
            <span>
              Sell your software<br />
              to government <span role="img" aria-label="US flag">🇺🇸</span>
            </span>
          </h1>
          
          <p className="text-xl text-gray-700 mb-6 text-center">
            Archon handles mandatory federal software<br />
            compliance (called FedRAMP) so you don't have to.
          </p>

          <div className="flex justify-center gap-2 md:gap-4">
            <Link to="/how-it-works">
              <Button className="text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2">
                How does it work?
              </Button>
            </Link>
            <Button url={NOTION_URL} className="text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2">
              Get started
            </Button>
          </div>
        </div>

        {/* Feature section */}
        <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl p-8 mt-10">
          <h2 className="text-3xl font-bold mb-4 text-center">Save 10 months and $1M with Archon's fast-track.</h2>

          <div className="flex gap-12">
            <div className="bg-white/80 p-8 rounded-xl flex-1">
              <p className="text-gray-700 mb-2">Take</p>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-bold">1</span>
                <span className="text-gray-400 mb-2"><span className="line-through">11</span> months</span>
              </div>
              <p className="text-gray-700">to integrate<br /> and prep for your audit</p>
            </div>

            <div className="bg-white/80 p-8 rounded-xl flex-1">
              <p className="text-gray-700 mb-2">Save</p>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-bold">$1M+</span>
              </div>
              <p className="text-gray-700">in upfront cost<br />compared to consultants</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto p-10 py-10 w-screen">
        <section id="why-archon" className="my-2 flex flex-col items-center">
          <h2 className="text-4xl font-bold mb-2 text-gray-900 text-center">Why sell to federal?</h2>
          <p className="text-xl text-gray-600 mb-2 max-w-2xl text-center">
            The government's IT purchases account for 20% of the U.S. software market. Also, "federal" isn't just limited to the U.S. government. As of January 2nd, 2024, any defense contractor or Department of Defense (DoD) funded organization seeking to utilize third-party software must ensure that all downstream vendors are also FedRAMP compliant. This recent requirement impacts SMBs' access to the $650B+ military software market.
          </p>
        </section>
      </div>
      
      <div className="max-w-[1200px] mx-auto p-10 py-2 w-screen">
        <section id="why-archon" className="my-2 flex flex-col items-center">
          <h2 className="text-4xl font-bold mb-2 text-gray-900 text-center">Four steps to FedRAMP:</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl text-center">
            To sell software to government, you need FedRAMP accreditation (kind of like SOC 2). FedRAMP is a government-wide cybersecurity standard.
          </p>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-[28px] md:left-10 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            {/* Timeline items */}
            <div className="space-y-12">
            <div className="relative flex items-start gap-8">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(70,85,105)] rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <div className="flex-grow pt-3">
                  <h3 className="text-2xl font-semibold mb-2">Integrate</h3>
                  <p className="text-gray-600">Integrate Archon's SDK into your codebase.</p>
                </div>
              </div>

              <div className="relative flex items-start gap-8">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(70,85,105)] rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <div className="flex-grow pt-3">
                  <h3 className="text-2xl font-semibold mb-2">Prepare Documentation</h3>
                  <p className="text-gray-600">Use Archon's Policy Tools to accelerate your documentation process.</p>
                </div>
              </div>

              <div className="relative flex items-start gap-8">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(90,110,130)] rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <div className="flex-grow pt-3">
                  <h3 className="text-2xl font-semibold mb-2">Get Your Audit</h3>
                  <p className="text-gray-600">Complete your security assessment.</p>
                </div>
              </div>

              <div className="relative flex items-start gap-8">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[rgb(18,24,38)] to-[rgb(110,130,150)] rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <div className="flex-grow pt-3">
                  <h3 className="text-2xl font-semibold mb-2">FedRAMP Review</h3>
                  <p className="text-gray-600">Wait for the Federal Project Management Office to review your audit results.</p>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="w-[100%] mx-auto mt-8 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 md:p-20">
            <div className="flex items-center justify-between md:gap-20 gap-8 flex-col md:flex-row">
              <div className="w-full md:w-1/2">
                <div className="bg-black rounded-lg p-4 md:p-6 font-mono">
                  <span className="typing-animation">
                    <span className="text-green-500">$</span> npm install @archon-inc/sdk
                  </span>
                </div>
              </div>
              <div className="w-full md:w-1/2 text-right">
                <h3 className="text-white text-4xl md:text-6xl font-bold mb-3 md:mb-5 text-center md:text-left">Instant integration.</h3>
                <p className="text-gray-300 text-center md:text-left">Your engineering team could integrate your codebase to our SDK in a week. Don't lose months of velocity learning the unwritten rules of FedRAMP.</p>
              </div>
            </div>
          </div> */}
        </section>
        <section className="my-16 flex items-center justify-center flex-col">
          <p className="text-5xl font-bold mb-4 text-center text-gray-900">Built by former government staffers.</p>
          <div className="flex justify-center items-center md:gap-16 gap-1 mt-8">
            <img src={Statelogo} alt="State Logo" className="h-20 object-contain" />
            <img src={Nistlogo} alt="NIST Logo" className="h-20 object-contain" />
            <img src={Georgialogo} alt="Georgia Logo" className="h-20 object-contain" />
          </div>
        </section>
      </div>
      <section className="bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto p-10 py-2 w-screen flex md:flex-row flex-col justify-center items-center relative">
          <div className="space-y-4 flex flex-col items-center relative mt-16">
            <p className="text-5xl font-bold text-center font-['Futura'] tracking-wider">
              <span className="text-[#B8860B]">&gt;</span>Inspire American Progress
            </p>
            <p className="text-center text-gray-300 max-w-2xl">
              Improve government efficiency and contribute the latest innovations to our nation.
            </p>
            <Button className="bg-[#B8860B] hover:bg-[#8B6914] transition-colors" url={NOTION_URL}>
              Get started now
            </Button>
          </div>
        </div>
      </section>
      {/* Footer with art deco–inspired golden lines */}
      <section className="bg-gray-900 text-white">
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
  )
=======
>>>>>>> Stashed changes
    <Router>
      <ScrollToTop />
      <Helmet>
        <title>Archon - FedRAMP Compliance Automation</title>
        <meta name="description" content="Archon automates FedRAMP and StateRAMP compliance for software companies, saving 10 months and $1M. Get certified 80% faster with our automated compliance tools." />
        
        {/* OpenGraph tags */}
        <meta property="og:title" content="Archon - FedRAMP Compliance Automation" />
        <meta property="og:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
        <meta property="og:image" content="/archon-og.png" />
        <meta property="og:url" content="https://archon.ai" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Archon - FedRAMP Compliance Automation" />
        <meta name="twitter:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
        <meta name="twitter:image" content="/archon-og.png" />
      </Helmet>
      <Routes>
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/book-demo" element={<BookDemo />} />
        <Route path="*" element={
          <>
            <Header />
            <Routes>
              <Route path="/" element={
                <>
                  <HeroSection />
                  <Staffers />
                  <InfoGrid />
                  <FastTrack />
                  <FourSteps />
                  <Contact />
                </>
              } />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
            </Routes>
          </>
        } />
      </Routes>
      <Footer />
    </Router>
  );
>>>>>>> Stashed changes
}
