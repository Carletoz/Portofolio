import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <Hero />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />

      <footer className="py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Carlos.dev. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;
