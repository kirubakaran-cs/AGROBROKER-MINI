import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  className?: string;
}

export function SectionHeading({ eyebrow, heading, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12 flex flex-col gap-2", className)}
    >
      <span className="font-mono-code text-sm font-medium text-primary">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
        {heading}
      </h2>
    </motion.div>
  );
}
