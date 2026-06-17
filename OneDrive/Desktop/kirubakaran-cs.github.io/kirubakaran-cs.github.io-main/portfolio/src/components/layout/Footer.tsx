import { Github, Linkedin, Mail, Twitter, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { personalInfo } from "@/data";

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-card/30 py-12 pt-16">
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Left */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-3 py-1.5 text-xs font-bold text-white">
                <span className="font-display tracking-wider">{personalInfo.initials}</span>
              </div>
              <span className="font-display text-lg font-bold">Alex Rivera</span>
            </div>
            <p className="text-sm text-secondary-foreground">
              Building the web, one commit at a time.
            </p>
          </div>

          {/* Center */}
          <div className="flex flex-col gap-4">
            <h3 className="font-mono-code text-sm font-semibold text-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm text-secondary-foreground">
              {["About", "Skills", "Projects", "Certifications", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="w-fit transition-colors hover:text-primary"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <h3 className="font-mono-code text-sm font-semibold text-foreground">Connect</h3>
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-border pt-6 text-xs text-secondary-foreground md:flex-row">
          <p>Designed & Built by Alex Rivera · {currentYear}</p>
          <p className="mt-2 md:mt-0">Built with React & Tailwind</p>
        </div>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg transition-transform hover:scale-110"
            aria-label="Scroll to top"
            data-testid="button-scroll-top"
          >
            <ChevronUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
