import { motion } from "framer-motion";
import { Calendar, MapPin, ExternalLink, Check, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data";

export function Experience() {
  const workExp = experiences.filter(e => e.type === "work");
  const eduExp = experiences.filter(e => e.type === "education");

  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
        <SectionHeading eyebrow="// my journey" heading="Work Experience" className="items-center text-center mb-16" />

        <div className="relative">
          {/* Center Line for Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent opacity-30" />

          {/* Work Experiences */}
          <div className="flex flex-col gap-12 lg:gap-0">
            {workExp.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center justify-between w-full ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                >
                  {/* Timeline Node */}
                  <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 z-10 shadow-lg">
                    <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping opacity-30 scale-150" />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block w-[calc(50%-3rem)]" />

                  {/* Content Card */}
                  <div className="w-full lg:w-[calc(50%-3rem)] bg-card/50 backdrop-blur-md border border-border rounded-xl p-6 lg:p-8 hover:border-cyan-400/30 transition-colors shadow-sm">
                    <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                    <a href={exp.companyUrl || "#"} className="inline-flex items-center gap-1.5 text-primary font-medium mb-4 hover:underline">
                      {exp.company} <ExternalLink className="h-3 w-3" />
                    </a>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 font-mono-code text-xs text-secondary-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.dateRange}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-secondary-foreground leading-relaxed">
                          <ChevronRight className="h-4 w-4 shrink-0 text-cyan-500 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span key={t} className="px-2 py-1 bg-muted border border-border rounded text-xs font-mono-code text-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Education Sub-section */}
          <div className="mt-24">
            <h3 className="text-2xl font-display font-bold text-foreground mb-8 text-center">Education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {eduExp.map((edu) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h4 className="text-lg font-bold text-foreground mb-1">{edu.role}</h4>
                  <p className="text-primary font-medium mb-3">{edu.company}</p>
                  
                  <div className="flex items-center justify-between text-xs font-mono-code text-secondary-foreground mb-4">
                    <span>{edu.dateRange}</span>
                    <span>{edu.location}</span>
                  </div>

                  <ul className="space-y-2">
                    {edu.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-secondary-foreground">
                        <Check className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
