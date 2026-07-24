import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import Contact from "./components/Contact";
import GrainOverlay from "./components/ui/GrainOverlay";
import { COMPANY } from "./constants";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Root MUST stay a plain <div>: no compositor-layer-promoting CSS
          properties on this element or any ancestor of <GrainOverlay>, or
          its fixed positioning re-anchors to that ancestor instead of the
          viewport. */}
      <div className="min-h-screen bg-surface-0 text-ink selection:bg-primary/30 selection:text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-ink focus-ring"
        >
          Saltar al contenido principal
        </a>

        <Navbar />

        <main id="main" tabIndex={-1}>
          <Hero />
          <Services />
          <CaseStudies />
          <Process />
          <Contact />
        </main>

        <footer className="py-8 text-center text-ink-subtle text-sm">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}. Todos los derechos reservados.</p>
        </footer>

        <GrainOverlay />
      </div>
    </MotionConfig>
  );
}

export default App;
