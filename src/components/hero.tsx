import React, { useState, useEffect, useRef } from "react"
import archonVideo from "../assets/ArchonVideo.mp4"

const NoiseFilter = () => (
  <svg className="absolute w-0 h-0">
    <defs>
      <filter id="noise">
        <feTurbulence 
          type="fractalNoise" 
          baseFrequency="0.80"
          numOctaves="4" 
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
  </svg>
);

export default function HeroSection() {
  const [email, setEmail] = useState("")
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [scrollOpacity, setScrollOpacity] = useState(1)
  const [isInputFocused, setIsInputFocused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let mounted = true

    const handleCanPlay = () => {
      if (!mounted) return
      setVideoLoaded(true)
      
      // Play video immediately when it can play
      video.play().catch(error => {
        // Fallback for browsers that require user interaction
        console.warn('Video autoplay failed:', error)
        // Add click-to-play functionality
        const playVideo = () => {
          video.play()
          document.removeEventListener('click', playVideo)
        }
        document.addEventListener('click', playVideo)
      })
    }

    // Set video attributes that help with autoplay
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    video.muted = true
    
    // Load and play video when component mounts
    video.addEventListener('canplay', handleCanPlay)
    video.load()

    // Cleanup
    return () => {
      mounted = false
      if (video) {
        video.removeEventListener('canplay', handleCanPlay)
        video.pause()
      }
    }
  }, [])

  useEffect(() => {
    // Skip scroll handling completely if input is focused on mobile
    if (isInputFocused && window.innerWidth <= 768) {
      setScrollOpacity(1); // Force full opacity when input is focused on mobile
      return;
    }
    
    const handleScroll = () => {
      // Only update opacity if not focused on input (mobile)
      if (!(isInputFocused && window.innerWidth <= 768)) {
        const scrollPosition = window.scrollY;
        const opacity = Math.max(0, 1 - (scrollPosition / 400));
        setScrollOpacity(opacity);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isInputFocused]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <NoiseFilter />
      
      {/* Video Background */}
      {!videoLoaded && (
        <div className="absolute top-0 left-0 w-full h-full bg-gray-900" />
      )}
      <video 
        ref={videoRef}
        loop 
        muted 
        playsInline
        preload="auto"
        className={`absolute top-0 left-0 w-full h-full object-cover ${videoLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
        style={{ opacity: scrollOpacity }}
      >
        <source src={archonVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full bg-black/70"
        style={{ opacity: scrollOpacity }} 
      />

      {/* Noise Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full mix-blend-overlay pointer-events-none"
        style={{ 
          opacity: scrollOpacity * 0.4,
          filter: 'url(#noise)',
          transform: 'scale(1.5)', // Makes the noise pattern less repetitive
        }}
      />

      {/* Additional Noise Layer */}
      <div 
        className="absolute top-0 left-0 w-full h-full mix-blend-soft-light pointer-events-none"
        style={{ 
          opacity: scrollOpacity * 0.3,
          filter: 'url(#noise)',
          transform: 'scale(2)', // Different scale for variety
        }}
      />

      {/* White Fade Overlay */}
      <div 
        className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-white to-transparent" 
        style={{ opacity: 1 - scrollOpacity }} 
      />

      {/* Content Container */}
      <div className="relative h-full w-full flex flex-col justify-between">
        {/* Center Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
          <h1 className="font-inter text-5xl sm:text-5xl md:text-6xl lg:text-[72px] text-white mb-6 sm:mb-4 leading-tight tracking-tight max-w-4xl font-semibold">
            Sell your software to
            <br className="hidden sm:inline" /> the government
          </h1>
          <p className="font-sans text-2xl sm:text-2xl md:text-2xl lg:text-3xl text-white max-w-3xl leading-relaxed tracking-wide px-4">
            Archon handles mandatory federal software compliance (called FedRAMP) so you can innovate faster.
          </p>
        </div>

        {/* Bottom Content - Glossy Container */}
        <div 
          className="w-full bg-[#646464]/37 backdrop-blur-[12px] border-t border-white" 
          style={{ 
            opacity: isInputFocused && window.innerWidth <= 768 ? 1 : scrollOpacity
          }}
        >
          <div className="max-w-[94vw] mx-auto px-4 sm:px-6 py-8 sm:py-6">
            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-white text-3xl md:text-[32px] lg:text-[40px] font-sans max-w-2xl text-center md:text-left leading-tight">
                Save 10 months and $1M
                <br className="hidden md:inline" /> with Archon's FastTrack
              </div>
              <form
                action="https://formspree.io/f/meoelkaw"
                method="POST"
                className="flex flex-col md:flex-row gap-4 w-full md:w-auto"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  className="h-12 px-6 bg-white/10 text-white placeholder:text-white/70 border border-white rounded-md focus:outline-none focus:ring-2 focus:ring-white/30 transition-all w-full md:w-[280px]"
                  required
                />
                <button
                  type="submit"
                  className="h-12 px-10 bg-white text-black rounded-md hover:bg-gray-100 transition-colors font-light tracking-wider uppercase font-inter w-full md:w-[200px] whitespace-nowrap"
                >
                  Book a Demo
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
