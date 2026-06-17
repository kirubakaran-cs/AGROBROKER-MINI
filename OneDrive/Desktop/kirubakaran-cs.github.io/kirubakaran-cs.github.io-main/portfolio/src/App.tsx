import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { motion, useReducedMotion } from "framer-motion";

function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <ThemeProvider>
      <div className="min-h-[100dvh] bg-background text-foreground antialiased selection:bg-cyan-500/30">
        <Navbar />

        <motion.main
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          id="main-content"
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </motion.main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
