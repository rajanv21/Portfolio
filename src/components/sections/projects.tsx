"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { projects } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";
import { cn } from "@/lib/utils";

const accentGradients = [
  "from-violet-600/30 via-purple-500/15 to-transparent",
  "from-blue-600/30 via-cyan-500/15 to-transparent",
  "from-indigo-600/30 via-violet-500/15 to-transparent",
];

export function Projects() {
  const isMobile = useIsMobile();
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section-shell relative">
      <div className="section-glow" aria-hidden="true" />

      <div className="section-container">
        <SectionHeader
          label="Projects"
          title="Featured work"
          description="Selected projects showcasing full-stack development, API design, and modern UI."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: isMobile ? 30 : 60,
                // rotateX triggers layer promotion and is expensive on mobile — skip it
                rotateX: isMobile ? 0 : 8,
              }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: isMobile ? 0.5 : 0.8,
                delay: i * (isMobile ? 0.08 : 0.15),
                ease: [0.16, 1, 0.3, 1],
              }}
              {...(!isMobile && { whileHover: { y: -10, transition: { duration: 0.4 } } })}
              className="group perspective-[1000px]"
              onMouseMove={isMobile ? undefined : (e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty("--mouse-x", `${x}%`);
                card.style.setProperty("--mouse-y", `${y}%`);
              }}
            >
              <div className="fx-card flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="fx-card-glow" />

                <div className={cn("relative h-36 bg-gradient-to-br", accentGradients[i % accentGradients.length])}>
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_30%,oklch(0.08_0.025_265)_100%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.08),transparent_50%)]" />
                  <span className="absolute left-6 top-6 font-mono text-5xl font-bold text-white/[0.05]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 backdrop-blur-md">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                      Featured
                    </span>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
                  </div>
                  <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-[10px] font-mono tracking-wide">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-3 border-t border-white/[0.06] pt-5">
                    <Magnetic strength={0.2} className="flex-1">
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <GitHubIcon className="h-3.5 w-3.5" />
                          Code
                        </a>
                      </Button>
                    </Magnetic>
                    <Magnetic strength={0.2} className="flex-1">
                      <Button size="sm" asChild className="w-full">
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      </Button>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
