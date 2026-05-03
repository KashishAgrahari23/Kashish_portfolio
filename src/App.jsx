import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import ThreeBackground from "@/components/ThreeBackground";
import GradientBlur from "@/components/GradientBlur";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen text-app overflow-x-hidden">
        <GradientBlur />
        <ThreeBackground />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
