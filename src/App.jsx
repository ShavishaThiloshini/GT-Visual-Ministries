import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MoodSection from './components/MoodSection';
import PopularVideos from './components/PopularVideos';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-text-body bg-primary-bg min-h-screen selection:bg-accent selection:text-primary-bg">
      <Navbar />
      <Hero />
      <About />
      <MoodSection />
      <PopularVideos />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
