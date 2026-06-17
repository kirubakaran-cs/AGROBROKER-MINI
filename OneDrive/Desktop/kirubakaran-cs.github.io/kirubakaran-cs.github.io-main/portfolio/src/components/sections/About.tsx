import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column */}
          <div className="flex flex-col">
            <SectionHeading eyebrow="// about me" heading="Who I Am" />

            <div className="flex flex-col gap-6 text-secondary-foreground text-lg leading-relaxed mb-10">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {about.traits.map(({ Icon, color, label, description }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{label}</h4>
                    <p className="text-sm text-secondary-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {about.stats.map(({ value, label, gradient }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 1) * 0.1 }}
                className="flex flex-col items-center justify-center p-6 rounded-xl border border-border bg-white/5 dark:bg-white/5 backdrop-blur-sm transition-transform hover:-translate-y-1"
              >
                <div className={`font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-2`}>
                  {value}
                </div>
                <div className="text-sm text-secondary-foreground text-center font-medium">{label}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
