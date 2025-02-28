import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HeroSection from "./components/hero.tsx";
import Staffers from "./components/staffers";
import InfoGrid from "./components/InfoGrid";
import FastTrack from "./components/FastTrack";
import FourSteps from "./components/FourSteps";
import Contact from "./components/contact";
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import PrivacyPolicy from './components/PrivacyPolicy';
import HowItWorks from './pages/HowItWorks';
import BookDemo from './pages/book-demo';
import ScrollToTop from './components/ScrollToTop';
import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/book-demo" element={<BookDemo />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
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
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  );
}
