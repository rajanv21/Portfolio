"use client";

import { motion } from "framer-motion";
import { Code2, Server, Cloud, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";
import { cn } from "@/lib/utils";

const categories = [
  { key: "frontend" as const, label: "Frontend", icon: Code2, accent: "from-violet-600/40 to-purple-900/10", dot: "bg-violet-400", glow: "group-hover:shadow-[0_0_40px_oklch(0.74_0.2_276/0.2)]" },
  { key: "backend" as const, label: "Backend", icon: Server, accent: "from-blue-600/40 to-cyan-900/10", dot: "bg-blue-400", glow: "group-hover:shadow-[0_0_40px_oklch(0.68_0.18_220/0.2)]" },
  { key: "cloud" as const, label: "Cloud & DevOps", icon: Cloud, accent: "from-indigo-600/40 to-violet-900/10", dot: "bg-indigo-400", glow: "group-hover:shadow-[0_0_40px_oklch(0.65_0.2_290/0.2)]" },
  { key: "tools" as const, label: "Tools", icon: Wrench, accent: "from-fuchsia-600/40 to-pink-900/10", dot: "bg-fuchsia-400", glow: "group-hover:shadow-[0_0_40px_oklch(0.7_0.2_330/0.2)]" },
];

export function Skills() {
  const isMobile = useIsMobile();

  return (
    <section id="skills" className="section-shell relative">
      <div className="section-glow" aria-hidden="true" />
      <div className="section-container">
        <SectionHeader
          label="Skills"
          title="Technologies I work with"
          description="A versatile toolkit for building modern, production-grade applications."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: isMobile ? 30 : 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: isMobile ? 0.5 : 0.7,
                  delay: i * (isMobile ? 0.08 : 0.12),
                  ease: [0.16, 1, 0.3, 1],
                }}
                {...(!isMobile && { whileHover: { y: -8 } })}
                className="group"
                onMouseMove={isMobile ? undefined : (e) => {
                  const el = e.currentTarget;
                  const rect = el.getBoundingClientRect();
                  el.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
                  el.style.setProperty("--mouse-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
                }}
              >
                <div className={cn("fx-card relative overflow-hidden rounded-2xl p-7 lg:p-8", cat.glow)}>
                  <div className="fx-card-glow" />
                  <div className={cn("pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b opacity-50", cat.accent)} />

                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-primary transition-all duration-500 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:shadow-[0_0_30px_oklch(0.74_0.2_276/0.25)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{cat.label}</h3>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        {skills[cat.key].length} technologies
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-7 flex flex-wrap gap-2.5">
                    {skills[cat.key].map((skill, j) =>
                      isMobile ? (
                        // Plain div on mobile — eliminates per-badge IntersectionObserver
                        <div key={skill}>
                          <Badge variant="secondary" className="skill-pill cursor-default font-mono text-[11px] tracking-wide">
                            <span className={cn("mr-2 inline-block h-1.5 w-1.5 rounded-full shadow-[0_0_6px_currentColor]", cat.dot)} />
                            {skill}
                          </Badge>
                        </div>
                      ) : (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + j * 0.03, duration: 0.4 }}
                        >
                          <Badge variant="secondary" className="skill-pill cursor-default font-mono text-[11px] tracking-wide">
                            <span className={cn("mr-2 inline-block h-1.5 w-1.5 rounded-full shadow-[0_0_6px_currentColor]", cat.dot)} />
                            {skill}
                          </Badge>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
