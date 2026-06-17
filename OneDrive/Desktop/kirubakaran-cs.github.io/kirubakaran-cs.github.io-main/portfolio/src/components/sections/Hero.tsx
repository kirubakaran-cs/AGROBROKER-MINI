import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { Download, Github, Linkedin, ChevronDown } from "lucide-react";
import { useTypewriter } from "@/hooks/useTypewriter";
import { personalInfo, techStack } from "@/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Hero() {
  const typewriterText = useTypewriter([
    "fast web apps",
    "scalable APIs",
    "clean UIs",
    "full-stack products",
  ]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-20"
    >
      {/* Background — orbs (dark) / grid (light) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="hidden dark:block">
          <div className="animate-float absolute -left-[5%] -top-[10%] h-[600px] w-[600px] rounded-full bg-cyan-500/8 blur-3xl" />
          <div
            className="animate-float absolute -right-[5%] top-[20%] h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-3xl"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="animate-float absolute -bottom-[5%] left-[30%] h-[400px] w-[400px] rounded-full bg-pink-500/6 blur-3xl"
            style={{ animationDelay: "2s" }}
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background dark:hidden" />
      </div>

      <div className="container relative z-10 mx-auto grid grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center"
        >
          {/* Mobile profile photo */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex justify-center lg:hidden"
          >
            <ProfilePhoto size="md" />
          </motion.div>

          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-6 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-4 w-4 animate-ping rounded-full bg-green-400 opacity-50 -translate-x-1 -translate-y-1" />
              <span className="h-2 w-2 rounded-full bg-green-400" />
            </span>
            <span className="font-mono-code text-sm font-medium text-secondary-foreground">
              // available for hire
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display mb-4 bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl"
          >
            {personalInfo.name}
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            variants={itemVariants}
            className="mb-6 text-2xl font-semibold text-foreground md:text-3xl"
          >
            I build{" "}
            <span className="text-primary">{typewriterText}</span>
            <span className="animate-blink font-mono-code text-primary">|</span>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="mb-8 max-w-lg text-lg text-secondary-foreground leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={itemVariants}
            className="mb-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              data-testid="link-view-work"
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/25"
            >
              View My Work
            </a>
            <a
              href="#"
              data-testid="link-download-cv"
              className="group relative flex items-center justify-center rounded-lg border border-transparent bg-clip-padding px-6 py-3 font-semibold text-foreground transition-all duration-300 before:absolute before:inset-0 before:-z-10 before:rounded-lg before:bg-gradient-to-r before:from-cyan-500 before:to-violet-500 before:p-[1px] before:content-[''] hover:text-white"
            >
              <div className="absolute inset-0 -z-10 rounded-lg bg-background transition-opacity duration-300 group-hover:opacity-0" />
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              data-testid="link-github"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              data-testid="link-linkedin"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm transition-colors hover:border-cyan-400/30 hover:text-cyan-400 dark:bg-white/5"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </motion.div>

          {/* Tech stack pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-xs font-medium text-foreground backdrop-blur-sm transition-transform hover:-translate-y-0.5 dark:bg-white/5 dark:border-white/10"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column — desktop: 3D tilt profile photo */}
        <div className="relative hidden lg:flex lg:items-center lg:justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center justify-center"
          >
            <ProfilePhoto size="lg" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-secondary-foreground"
      >
        <span className="font-mono-code text-xs">scroll to explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}

/**
 * ProfilePhoto — circular avatar with 3D tilt on hover.
 *
 * To use your real photo, replace the gradient initials div with:
 *   <img
 *     src="/profile.jpg"          ← drop your photo in artifacts/portfolio/public/
 *     alt="Alex Rivera"
 *     className="h-full w-full object-cover"
 *   />
 */
function ProfilePhoto({ size }: { size: "md" | "lg" }) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24 };
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-18, 18]), springConfig);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [18, -18]), springConfig);
  const glowX  = useSpring(useTransform(rawX, [-0.5, 0.5], [0, 100]),  springConfig);
  const glowY  = useSpring(useTransform(rawY, [-0.5, 0.5], [0, 100]),  springConfig);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const outerSize = size === "lg" ? "h-72 w-72 xl:h-80 xl:w-80" : "h-32 w-32";
  const initialsText = size === "lg" ? "text-5xl" : "text-3xl";

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        perspective: 800,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={size === "lg" ? handleMouseMove : undefined}
      onMouseLeave={size === "lg" ? handleMouseLeave : undefined}
      className={`relative ${outerSize} flex-shrink-0 cursor-pointer select-none`}
    >
      {/* Dynamic glow that follows cursor */}
      {size === "lg" && (
        <motion.div
          className="absolute inset-0 rounded-full opacity-40 blur-2xl pointer-events-none"
          style={{
            background: glowX.get() !== undefined
              ? `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, #00C6FF, #8B5CF6)`
              : "radial-gradient(circle at 50% 50%, #00C6FF, #8B5CF6)",
          }}
        />
      )}

      {/* Static soft glow (always visible) */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 opacity-25 blur-xl" />

      {/* Gradient border ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 p-[3px]">
        <div className="h-full w-full rounded-full bg-background" />
      </div>

      {/* Photo / placeholder */}
      <div className="absolute inset-[3px] overflow-hidden rounded-full">
        {/*
          REPLACE THIS DIV WITH YOUR PHOTO:
          <img
            src="/profile.jpg"
            alt="Alex Rivera"
            className="h-full w-full object-cover"
          />
        */}
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F1117] to-[#161B27]">
          <span
            className={`font-display font-extrabold bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent ${initialsText}`}
          >
            AR
          </span>
        </div>
      </div>
    </motion.div>
  );
}
