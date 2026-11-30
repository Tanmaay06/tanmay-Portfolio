import './styles/globals.css';
import './styles/cursor.css';

import Navbar           from './components/layout/Navbar';
import Footer           from './components/layout/Footer';
import Hero             from './components/sections/Hero';
import About            from './components/sections/About';
import Skills           from './components/sections/Skills';
import Projects         from './components/sections/Projects';
import Experience       from './components/sections/Experience';
import Achievements     from './components/sections/Achievements';
import Contact          from './components/sections/Contact';
import CustomCursor     from './components/ui/CustomCursor';
import ParticleBackground from './components/ui/ParticleBackground';
import BackToTop        from './components/ui/BackToTop';
import ScrollProgress   from './components/ui/ScrollProgress';
import PageLoader       from './components/ui/PageLoader';

function App() {
  return (
    <>
      {/* Page loader */}
      <PageLoader />

      {/* Global UI */}
      <CustomCursor />
      <ScrollProgress />
      <ParticleBackground />

      {/* Layout */}
      <Navbar />

      <main id="main-content" role="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
