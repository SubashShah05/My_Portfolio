"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";

export function HeroSection() {
  const { content, editMode, setActivePanel, handleFileUpload } = usePortfolioEditor();

  return (
    <section id="home" className="group relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-20%] h-72 w-72 rounded-full bg-violet-600/35 blur-[140px]" />
        <div className="absolute right-[-5%] top-10 h-80 w-80 rounded-full bg-sky-500/30 blur-[140px]" />
        <div className="absolute bottom-0 left-[20%] h-64 w-64 rounded-full bg-fuchsia-500/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
            <Sparkles size={16} className="text-violet-300" />
            {content.hero.badge}
          </div>

          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
            Hi, I&apos;m <span className="bg-linear-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">{content.hero.name}</span>
          </h1>

          <div className="mt-5 text-xl font-medium text-slate-300 sm:text-2xl">
            <TypeAnimation
              sequence={[
                content.hero.title,
                1000,
                "MERN Stack Developer",
                1000,
                "Generative AI Engineer",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-slate-100"
            />
          </div>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            {content.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              {content.hero.primaryCta}
              <ArrowRight size={16} />
            </a>
            {!editMode && (
              <a
                href={content.resumeFile}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:bg-white/10"
              >
                <Download size={16} />
                {content.hero.secondaryCta}
              </a>
            )}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {content.hero.stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur">
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.02, 1], y: [0, -8, 0] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="relative rounded-[2rem] border border-violet-400/30 bg-slate-950/70 p-3 shadow-[0_0_80px_rgba(124,58,237,0.25)]"
          >
            <div className="absolute inset-0 rounded-[2rem] border border-white/10" />
            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute -inset-4 rounded-[2.4rem] border border-violet-300/20 bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10 blur-2xl"
            />
            <motion.div
              whileHover={{ scale: 1.03, transition: { duration: 0.35, ease: "easeOut" } }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="group relative rounded-[1.5rem]"
            >
              <div className="absolute inset-0 rounded-[1.5rem] bg-violet-400/20 blur-2xl transition duration-300 group-hover:bg-violet-300/30" />
              <div className="absolute -inset-1.5 rounded-[1.7rem] border border-violet-300/20 bg-violet-400/10 blur-xl transition duration-300 group-hover:border-violet-200/30 group-hover:bg-violet-300/20" />
              {editMode ? (
                <label className="relative block cursor-pointer overflow-hidden rounded-[1.5rem]">
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(event) => handleFileUpload(event, "image")} />
                  <Image
                    src={content.profileImage}
                    alt={content.hero.name}
                    width={640}
                    height={760}
                    priority
                    className="relative h-auto w-full rounded-[1.5rem] object-cover transition duration-300"
                  />
                </label>
              ) : (
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={content.profileImage}
                    alt={content.hero.name}
                    width={640}
                    height={760}
                    priority
                    className="relative h-auto w-full rounded-[1.5rem] object-cover transition duration-300"
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Hero")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </section>
  );
}
