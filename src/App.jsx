import React, { useState, useEffect, useRef } from "react";
import archonVideo from "./assets/ArchonVideo.mp4";
import { Link } from "react-router-dom";
import Archon from "./assets/archon.svg";
import Capitol from "./assets/capitol-render.png";
import Georgialogo from "./assets/georgialogo.png";
import Icon from "./assets/icon.svg";
import Nistlogo from "./assets/nistlogo.png";
import Statelogo from "./assets/statelogo.png";
import WordmarkBlack from "./assets/wordmark-black.svg";
import YComb from "./assets/ycomb.png";
import Button from "./Button";
import HeroSection from "./components/hero.tsx";
import Header from "./components/Header";
import Staffers from "./components/staffers";
import InfoGrid from "./components/InfoGrid";
import FastTrack from "./components/FastTrack";
import FourSteps from "./components/FourSteps";
import Contact from "./components/contact";
import Footer from "./components/footer";


export default function App() {
  const [email, setEmail] = useState("");
  const [videoLoaded, setVideoLoaded] = useState(false);
  // Instead of updating opacity continuously, we trigger a fade-out once scrolling starts.
  const [fadeOut, setFadeOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    <>
      <HeroSection />
      <Header />
      <Staffers />
      <InfoGrid />
      <FastTrack />
      <FourSteps />
      <Contact />
      <Footer />
    </>
  );
}
