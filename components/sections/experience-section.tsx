"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

const experiences = [
  {
    title: "Senior Frontend Engineer",
    company: "Aether Labs",
    period: "2023 — Present",
    description: "Leading UI architecture and product experiences for AI-native workflow platforms.",
    icon: BriefcaseBusiness,
    iconClass: "text-cyan-300",
  },
  {
    title: "Full Stack Developer",
    company: "Northstar Studio",
    period: "2021 — 2023",
    description: "Built client-facing web apps with React, Node, and cloud-native infrastructure.",
    icon: BriefcaseBusiness,
    iconClass: "text-cyan-300",
  },
  {
    title: "B.Sc. Computer Science",
    company: "University of Technology",
    period: "2017 — 2021",
    description: "Focused on human-computer interaction, systems design, and modern web development.",
    icon: GraduationCap,
    iconClass: "text-slate-100",
  },
];

export function ExperienceSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="A steady track record of building modern products and teams."
          description="My career has been shaped by shipping thoughtful interfaces and reliable systems in fast-moving environments."
        />

        <div className="mt-12 space-y-5">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <GlassCard className="flex flex-col gap-4 p-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-200">
                      <Icon size={20} className={item.iconClass} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-base text-violet-200">{item.company}</p>
                    </div>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
                    {item.period}
                  </div>
                  <p className="max-w-2xl text-sm leading-7 text-slate-400 md:pl-3">{item.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
