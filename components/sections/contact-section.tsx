"use client";

import { motion } from "framer-motion";
import { Mail, Send, Sparkles } from "lucide-react";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  return (
    <section id="contact" className="group relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={content.contact.eyebrow}
          title={content.contact.title}
          description={content.contact.description}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12"
        >
          <GlassCard className="overflow-hidden p-8 sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Start a conversation</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">{content.contact.email}</h3>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-400">
                  {content.contact.description}
                </p>
              </div>
              <a
                href="mailto:suwashshah5@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Mail size={16} className="text-rose-400" />
                {content.contact.buttonLabel}
                <Send size={16} className="text-emerald-300" />
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Contact")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </section>
  );
}
