import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, skillIconMap } from "@/data";
import { cn } from "@/lib/utils";

type Category = "all" | "frontend" | "backend" | "database" | "devops";

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "devops", label: "DevOps" },
];

function getSkillAbbrev(name: string) {
  if (name.includes(".")) return name.split(".")[0].slice(0, 2).toUpperCase();
  if (name.includes(" ")) return name.split(" ").map((w) => w[0]).join("").toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <SectionHeading
          eyebrow="// what I work with"
          heading="My Tech Stack"
          className="items-center text-center"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              data-testid={`tab-skill-${cat.id}`}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20"
                  : "bg-card border border-border text-secondary-foreground hover:text-foreground hover:border-cyan-500/30"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const entry = skillIconMap[skill.name];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group flex flex-col items-center justify-center gap-3 p-5 rounded-xl border border-border bg-card hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 transition-all cursor-default"
                >
                  {/* Icon or abbrev */}
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                    style={entry ? { backgroundColor: `${entry.color}15`, borderColor: `${entry.color}30` } : {}}
                  >
                    {entry ? (
                      <entry.Icon
                        style={{ color: entry.color }}
                        className="w-6 h-6"
                        aria-label={skill.name}
                      />
                    ) : (
                      <span className="font-display font-bold text-lg text-foreground">
                        {getSkillAbbrev(skill.name)}
                      </span>
                    )}
                  </div>

                  <span className="font-mono-code text-xs text-center text-foreground font-medium leading-tight">
                    {skill.name}
                  </span>

                  {/* Proficiency dots */}
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((dot) => {
                      const isFilled = skill.level >= dot * 20 - 10;
                      return (
                        <div
                          key={dot}
                          className={cn(
                            "w-1.5 h-1.5 rounded-full transition-colors",
                            isFilled
                              ? "bg-gradient-to-r from-cyan-400 to-violet-500"
                              : "bg-border"
                          )}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
