"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, Sparkles } from "lucide-react";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  return (
    <section id="about" className="group relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={content.about.eyebrow}
          title={content.about.title}
          description={content.about.description}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard className="h-full p-8">
              <div className="flex items-center gap-3 text-sky-200">
                <BrainCircuit size={20} className="text-sky-300" />
                <p className="text-sm font-semibold uppercase tracking-[0.28em]">Who I am</p>
              </div>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                I’ve spent my time designing and shipping web products that combine a sharp UI foundation with pragmatic engineering. Whether it’s a developer tooling platform, a SaaS experience, or an AI-assisted workflow, I focus on making the experience feel premium while keeping the codebase maintainable.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {content.about.points.map((point, index) => (
              <GlassCard key={point} className="p-6">
                <div className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-violet-200">
                    {index % 2 === 0 ? <Code2 size={18} className="text-sky-400" /> : <Sparkles size={18} className="text-violet-300" />}
                  </div>
                  <p className="text-base leading-7 text-slate-300">{point}</p>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("About")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <BrainCircuit size={14} />
        </button>
      )}
    </section>
  );
}
