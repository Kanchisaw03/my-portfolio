import { Navigation } from './components/layout/Navigation';
import { HeroSection } from './components/hero/HeroSection';
import { ActiveSpecimensSection } from './components/specimens/ActiveSpecimensSection';
import { LabCapabilitiesSection } from './components/capabilities/LabCapabilitiesSection';
import { BackgroundSystem } from './components/ui/BackgroundSystem';
import { ScrollProvider } from './context/ScrollContext';
import './index.css';

function Footer() {
  return (
    <footer className="py-20 text-center">
      <div className="max-w-7xl mx-auto px-6">
        {/* Calm closing message */}
        <p className="text-lg text-lab-text/60 mb-8 italic">
          This lab is always evolving.
        </p>

        {/* Resume button - appears quietly */}
        <a
          href="#resume"
          className="inline-block px-6 py-3 bg-white/60 text-lab-text rounded-full font-medium 
                               border border-lab-pink/40 shadow-soft transition-all duration-300
                               hover:bg-white/80 hover:shadow-lg hover:-translate-y-1"
        >
          View Resume
        </a>

        {/* Credits */}
        <div className="mt-16 pt-8 border-t border-lab-pink/10">
          <p className="text-sm text-lab-text/40">
            Designed & built with care by Kanchi Kumari
          </p>
          <p className="text-xs text-lab-text/30 mt-2">
            The Soft Lab © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <ScrollProvider>
      {/* Sophisticated 3-layer background system */}
      <BackgroundSystem />

      <div className="min-h-screen relative">
        <HeroSection />
        <ActiveSpecimensSection />
        <LabCapabilitiesSection />
        <Footer />
        <Navigation />
      </div>
    </ScrollProvider>
  );
}

export default App;

