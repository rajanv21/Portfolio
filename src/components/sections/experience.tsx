"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";

export function Experience() {
  const isMobile = useIsMobile();

  return (
    <section id="experience" className="section-shell relative">
      <div className="section-glow" aria-hidden="true" />
      <div className="section-container">
        <SectionHeader
          label="Experience"
          title="Professional journey"
          description="A track record of building impactful software across diverse domains."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-primary/30 to-transparent sm:left-1/2 sm:-translate-x-px" aria-hidden="true" />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={`${item.title}-${item.period}`}
                initial={{
                  opacity: 0,
                  y: isMobile ? 25 : 50,
                  // Always include filter — avoids blur getting stuck when isMobile
                  // changes after the animation has already been triggered.
                  filter: isMobile ? "blur(0px)" : "blur(6px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: isMobile ? 0.45 : 0.7,
                  delay: i * (isMobile ? 0.08 : 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 sm:pl-0"
              >
                <div className="absolute left-0 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background shadow-[0_0_24px_oklch(0.74_0.2_276/0.25)] sm:left-1/2 sm:-translate-x-1/2">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>

                <div
                  className="fx-card rounded-2xl p-7 sm:mx-auto sm:max-w-[calc(50%-2.5rem)] sm:even:ml-[calc(50%+2.5rem)] sm:odd:mr-[calc(50%+2.5rem)]"
                  onMouseMove={isMobile ? undefined : (e) => {
                    const el = e.currentTarget;
                    const rect = el.getBoundingClientRect();
                    el.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
                    el.style.setProperty("--mouse-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
                  }}
                >
                  <div className="fx-card-glow" />
                  <div className="relative">
                    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                      <Badge variant="secondary" className="font-mono text-[10px] tracking-widest">{item.period}</Badge>
                    </div>
                    {item.company ? <p className="mb-3 text-sm font-medium text-primary">{item.company}</p> : null}
                    {item.description ? <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p> : null}
                    <ul className={item.company || item.description ? "space-y-2.5" : "mt-1 space-y-2.5"}>
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--glow)]" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
