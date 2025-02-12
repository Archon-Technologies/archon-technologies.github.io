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

  // Get the current URL for og:url
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://archon.inc';
  const baseUrl = 'https://archon.inc';
  const imageUrl = `${baseUrl}/archon-og.png`;

  return (
    <>
      <Router>
        <ScrollToTop />
        <Helmet>
          <title>Archon - FedRAMP Compliance Automation</title>
          <meta name="description" content="Archon automates FedRAMP and StateRAMP compliance for software companies, saving 10 months and $1M. Get certified 80% faster with our automated compliance tools." />
          
          {/* Basic Meta Tags */}
          <meta name="image" content={imageUrl} />
          
          {/* OpenGraph tags */}
          <meta property="og:title" content="Archon - FedRAMP Compliance Automation" />
          <meta property="og:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
          <meta property="og:image" content={imageUrl} />
          <meta property="og:image:secure_url" content={imageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="Archon FedRAMP Compliance Automation" />
          <meta property="og:url" content={currentUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Archon" />
          
          {/* Twitter Card tags */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Archon - FedRAMP Compliance Automation" />
          <meta name="twitter:description" content="Save 10 months and $1M on FedRAMP certification. Archon automates federal software compliance so you can sell to government faster." />
          <meta name="twitter:image" content={imageUrl} />
          
          {/* Additional debugging meta tags */}
          <link rel="image_src" href={imageUrl} />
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
    </>
  );
}
