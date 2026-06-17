import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data";
import { cn } from "@/lib/utils";

type Category = "all" | "fullstack" | "api";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "all" || project.category === activeCategory
  );

  const featuredProject = projects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured || activeCategory !== "all");

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <SectionHeading eyebrow="// what I've built" heading="Featured Projects" />

        <div className="flex flex-wrap gap-2 mb-12">
          {[
            { id: "all", label: "All" },
            { id: "fullstack", label: "Full-Stack" },
            { id: "api", label: "API & Backend" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as Category)}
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

        {/* Featured Project */}
        {activeCategory === "all" && featuredProject && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 relative group rounded-xl overflow-hidden h-64 sm:h-80 lg:h-96 w-full">
              <div className={cn("absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105", featuredProject.gradient)} />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <a href={featuredProject.liveUrl || "#"} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors">
                  View Project <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right">
              <span className="font-mono-code text-primary text-sm mb-2">Featured Project</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">{featuredProject.title}</h3>
              
              <div className="bg-card border border-border rounded-xl p-6 shadow-xl mb-6 lg:-ml-12 z-10 w-full lg:w-[110%]">
                <p className="text-secondary-foreground leading-relaxed">{featuredProject.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6 lg:justify-end">
                {featuredProject.tech.map((tech) => (
                  <span key={tech} className="font-mono-code text-xs text-foreground bg-muted px-2.5 py-1 rounded-md border border-border">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4">
                <a href={featuredProject.githubUrl || "#"} className="text-secondary-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
                  <Github className="h-5 w-5" /> Source Code
                </a>
                <a href={featuredProject.liveUrl || "#"} className="text-secondary-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
                  <ExternalLink className="h-5 w-5" /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regular Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {regularProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:-translate-y-1.5 hover:shadow-xl hover:border-cyan-400/30 transition-all duration-300"
              >
                <div className={cn("relative h-48 w-full bg-gradient-to-br", project.gradient)}>
                  <div className="absolute top-3 left-3 bg-black/30 backdrop-blur-md border border-white/10 text-white text-xs px-2.5 py-1 rounded-full font-mono-code capitalize">
                    {project.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="font-display font-bold text-xl text-foreground mb-2">{project.title}</h4>
                  <p className="text-secondary-foreground text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs font-mono-code text-foreground bg-muted border border-border px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="px-6 py-4 border-t border-border flex justify-end gap-3 bg-muted/30">
                  <a href={project.githubUrl || "#"} className="text-secondary-foreground hover:text-foreground transition-colors p-1" aria-label="GitHub">
                    <Github className="h-4 w-4" />
                  </a>
                  <a href={project.liveUrl || "#"} className="text-secondary-foreground hover:text-foreground transition-colors p-1" aria-label="External Link">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
