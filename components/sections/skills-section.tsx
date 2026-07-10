"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillIcon, getSkillIconColor } from "@/lib/skill-icons";

export function SkillsSection() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  return (
    <section id="skills" className="group relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A modern stack for building fast, thoughtful products."
          description="These are the tools I reach for to turn architectural ideas into polished, scalable experiences."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2 } }}
            >
              <GlassCard className="group p-5 transition hover:border-violet-400/30 hover:bg-white/8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition group-hover:text-white">
                    <SkillIcon icon={skill.icon} className={`h-4 w-4 ${getSkillIconColor(skill.name)} transition-colors duration-200`} />
                  </div>
                  <span className="text-lg font-semibold text-white">{skill.name}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Skills")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </section>
  );
}
