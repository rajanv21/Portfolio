"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Send, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const isMobile = useIsMobile();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      const name = data.get("name");
      const email = data.get("email");
      const message = data.get("message");
      window.location.href = `mailto:${siteConfig.email}?subject=Portfolio Contact from ${name}&body=${message}%0A%0AFrom: ${email}`;
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section-shell relative">
      <div className="section-glow" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_100%,oklch(0.74_0.2_276/0.08),transparent)]" aria-hidden="true" />
      <div className="section-container">
        <SectionHeader
          label="Contact"
          title="Let's build something great"
          description="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 0 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: isMobile ? 0.5 : 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-7"
          >
            <div className="fx-card rounded-2xl p-7">
              <div className="flex items-center gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[0_0_30px_oklch(0.74_0.2_276/0.15)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-lg font-medium transition-colors hover:text-primary">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
            <p className="leading-relaxed text-muted-foreground">
              I typically respond within 24 hours. Whether it&apos;s a freelance project, full-time opportunity, or just a technical chat — feel free to reach out.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isMobile ? 0 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: isMobile ? 0.5 : 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {submitted ? (
              <div className="fx-card flex flex-col items-center gap-5 rounded-2xl p-14 text-center">
                <CheckCircle className="h-14 w-14 text-primary shadow-[0_0_40px_oklch(0.74_0.2_276/0.3)]" />
                <h3 className="text-2xl font-semibold">Message sent!</h3>
                <p className="text-muted-foreground">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>Send another message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="fx-card space-y-5 rounded-2xl p-7 sm:p-9">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your name" className="border-white/10 bg-white/[0.03] backdrop-blur-sm" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="you@example.com" className="border-white/10 bg-white/[0.03] backdrop-blur-sm" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell me about your project..." rows={5} className="border-white/10 bg-white/[0.03] backdrop-blur-sm" required />
                </div>
                <Magnetic strength={0.25} className="w-full">
                  <Button type="submit" variant="glow" className="h-12 w-full" disabled={loading}>
                    <Send className="h-4 w-4" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </Magnetic>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
