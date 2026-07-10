"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProjectsSection() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  return (
    <section id="projects" className="group relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected work that balances craft, clarity, and velocity."
          description="Each case study focuses on meaningful product outcomes while keeping the interface polished and intuitive."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {content.projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <GlassCard className="overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href={project.github} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">
                      <FaGithub size={16} className="text-slate-100" />
                      GitHub
                    </a>
                    <a href={project.live} className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
                      Live Demo
                      <FaExternalLinkAlt size={16} className="text-white" />
                    </a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Projects")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </section>
  );
}
