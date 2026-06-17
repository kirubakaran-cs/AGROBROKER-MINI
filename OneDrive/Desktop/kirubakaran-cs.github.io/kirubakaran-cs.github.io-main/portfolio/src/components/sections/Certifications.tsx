import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Award, Cloud, Network, Code2, ShieldCheck, ImageIcon } from "lucide-react";
import { certifications } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Certification } from "@/data";

type FilterCategory = "all" | Certification["category"];

const tabs: { label: string; value: FilterCategory }[] = [
  { label: "All", value: "all" },
  { label: "Cybersecurity", value: "cybersecurity" },
  { label: "Cloud", value: "cloud" },
  { label: "Networking", value: "networking" },
  { label: "Development", value: "development" },
];

const categoryIcons: Record<Certification["category"], React.ReactNode> = {
  cybersecurity: <ShieldCheck className="h-5 w-5" />,
  cloud:         <Cloud className="h-5 w-5" />,
  networking:    <Network className="h-5 w-5" />,
  development:   <Code2 className="h-5 w-5" />,
};

const categoryColors: Record<Certification["category"], string> = {
  cybersecurity: "text-red-400 bg-red-500/15",
  cloud:         "text-orange-400 bg-orange-500/15",
  networking:    "text-violet-400 bg-violet-500/15",
  development:   "text-emerald-400 bg-emerald-500/15",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filtered =
    activeFilter === "all"
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="// credentials" heading="Certifications" />
        <p className="mb-10 -mt-6 max-w-2xl text-secondary-foreground">
          Validated skills across cybersecurity, cloud infrastructure, networking, and software
          development.
        </p>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              data-testid={`tab-cert-${tab.value}`}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                activeFilter === tab.value
                  ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-md shadow-cyan-500/10"
                  : "bg-white/5 text-secondary-foreground hover:text-foreground border border-border hover:border-cyan-400/30"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((cert) => (
              <CertCard key={cert.id} cert={cert} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-secondary-foreground">
            <Award className="mb-4 h-10 w-10 opacity-40" />
            <p className="text-sm">No certifications in this category yet.</p>
          </div>
        )}

        {/* Helper note */}
        <p className="mt-8 text-xs text-secondary-foreground/50 font-mono-code">
          // To add a cert image: set imageUrl in the certifications array in src/data/portfolio.ts
        </p>
      </div>
    </section>
  );
}

function CertCard({ cert }: { cert: Certification }) {
  return (
    <motion.div
      variants={cardVariants}
      data-testid={`card-cert-${cert.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-500/5"
    >
      {/* ── Certificate Image Area ─────────────────────────────────────────── */}
      <div className="relative h-44 w-full overflow-hidden bg-muted/30">
        {cert.imageUrl ? (
          <img
            src={cert.imageUrl}
            alt={`${cert.name} certificate`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          /* Gradient placeholder with large category icon */
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br ${cert.gradient} opacity-80`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm">
              <span className="scale-[1.8]">{categoryIcons[cert.category]}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
              <ImageIcon className="h-3 w-3 text-white/80" />
              <span className="text-xs font-medium text-white/80">Add certificate image</span>
            </div>
          </div>
        )}

        {/* Category badge overlay */}
        <div className="absolute left-3 top-3">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-mono-code font-semibold capitalize backdrop-blur-sm",
              categoryColors[cert.category]
            )}
          >
            {cert.category}
          </span>
        </div>
      </div>

      {/* ── Card Body ─────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-5">
        {/* Icon + name row */}
        <div className="mb-3 flex items-start gap-3">
          <div
            className={cn(
              "mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg",
              categoryColors[cert.category]
            )}
          >
            {categoryIcons[cert.category]}
          </div>
          <h3 className="text-base font-semibold text-foreground leading-snug">
            {cert.name}
          </h3>
        </div>

        {/* Issuer + date */}
        <p className="mb-3 font-mono-code text-xs text-secondary-foreground">
          {cert.issuer} · {cert.date}
        </p>

        {/* Description */}
        <p className="mb-5 flex-1 text-sm text-secondary-foreground leading-relaxed">
          {cert.description}
        </p>

        {/* Credential link */}
        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noreferrer"
            data-testid={`link-cert-${cert.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary opacity-70 transition-all duration-200 hover:opacity-100 hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Credential
          </a>
        )}
      </div>
    </motion.div>
  );
}
