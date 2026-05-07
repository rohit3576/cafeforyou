import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Grain from './components/Grain';
import Hero from './sections/Hero';
import About from './sections/About';
import Menu from './sections/Menu';
import Gallery from './sections/Gallery';
import Experience from './sections/Experience';
import Testimonials from './sections/Testimonials';
import Reservations from './sections/Reservations';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Add custom scroll behavior for buttery smoothness if needed
    // or just rely on CSS scroll-behavior: smooth
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-tan selection:text-espresso">
      <CustomCursor />
      <Grain />
      <Navbar />
      
      <main className="bg-cream">
        <Hero />
        <About />
        <Experience />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservations />
      </main>

      <Footer />
    </div>
  );
}

export default App;
