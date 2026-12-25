import { useEffect } from "react";
import { AboutContact } from "./components/AboutContact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Navbar } from "./components/Navbar";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";

function App() {
  // The 3D blocks lean towards the pointer.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const root = document.documentElement.style;
      root.setProperty("--px", String((e.clientX / window.innerWidth) * 2 - 1));
      root.setProperty("--py", String((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main">
        <Hero />
        <Journey />
        <Experience />
        <Projects />
        <Skills />
        <AboutContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
