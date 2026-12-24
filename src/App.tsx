import { AboutContact } from "./components/AboutContact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";

function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main">
        <Hero />
        <Journey />
        <Experience />
        <Projects />
        <AboutContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
