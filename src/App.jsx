import Hero from "./components/Hero";
import Grain from "./components/Grain";
import Cursor from "./components/Cursor";
import ScrollText from "./components/ScrollText";
import About from "./components/About";
import SplitSection from "./components/SplitSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";
import { useLenis } from "./hooks/useLenis";

function App() {
  useLenis(); // Initialize smooth scroll

  return (
    <div>
      <Grain />
      <Cursor />
      <Hero />
      <ScrollText />
      <About />
      <SplitSection />
      <Skills />
      <Projects />
      <Certifications />
      <Footer />
    </div>
  );
}

export default App;