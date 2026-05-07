import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Grain from './components/Grain';
import Hero from './sections/Hero';

const About = lazy(() => import('./sections/About'));
const Menu = lazy(() => import('./sections/Menu'));
const Gallery = lazy(() => import('./sections/Gallery'));
const Experience = lazy(() => import('./sections/Experience'));
const Testimonials = lazy(() => import('./sections/Testimonials'));
const Reservations = lazy(() => import('./sections/Reservations'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      <div className="relative min-h-screen selection:bg-tan selection:text-espresso">
        <CustomCursor />
        <Grain />
        <Navbar />

        <main className="bg-cream">
          <Hero />
          <Suspense fallback={null}>
            <About />
            <Experience />
            <Menu />
            <Gallery />
            <Testimonials />
            <Reservations />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
