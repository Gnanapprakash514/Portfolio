import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Background & Core layout components

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';

// Portfolio sections
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProductManagement from './components/ProductManagement';
import Achievements from './components/Achievements';
import CodingProfiles from './components/CodingProfiles';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative min-h-screen selection:bg-indigo-500/30 selection:text-indigo-200"
        >
          {/* Interactive background nodes */}


          {/* Sticky responsive navigation bar */}
          <Navbar />

          {/* Core portfolio content */}
          <main className="relative z-10 w-full">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <ProductManagement />
            <Achievements />
            <CodingProfiles />
            <Certifications />
            <Contact />
          </main>

          {/* Professional footer with social shortcuts */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
