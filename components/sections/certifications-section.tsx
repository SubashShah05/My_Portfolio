"use client";

import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

function getCertificateHrefCandidates(cert: { link?: string; file?: string }) {
  const candidate = [cert.link, cert.file].find((value) => typeof value === "string" && value.trim().length > 0);
  if (!candidate) return [];

  const value = candidate.trim();
  if (value === "#" || value === "javascript:void(0)") return [];
  if (value.startsWith("data:")) return [value];
  if (/^(https?:\/\/|mailto:|blob:)/i.test(value)) return [value];

  const normalizedValue = value.replace(/^\.\//, "").replace(/^\/public\//, "/").replace(/^public\//, "").replace(/^\/+/, "");
  if (!normalizedValue) return [];

  const candidates = [`/${normalizedValue}`];
  if (!normalizedValue.startsWith("certificates/")) {
    candidates.push(`/certificates/${normalizedValue}`);
  }

  return candidates;
}

async function resolveValidCertificateHref(cert: { link?: string; file?: string }) {
  const candidates = getCertificateHrefCandidates(cert);
  if (candidates.length === 0) return null;

  for (const candidate of candidates) {
    if (/^(https?:\/\/|mailto:|data:|blob:)/i.test(candidate)) {
      return candidate;
    }

    try {
      const response = await fetch(candidate, { method: "HEAD" });
      if (response.ok) {
        return candidate;
      }
    } catch {
      // Ignore and try the next candidate
    }
  }

  return null;
}

export function CertificationsSection() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  const handleCertificateClick = async (event: MouseEvent<HTMLAnchorElement>, cert: { link?: string; file?: string }) => {
    event.preventDefault();

    const candidates = getCertificateHrefCandidates(cert);
    console.log("[CERTIFICATE] Candidate URLs", candidates);

    if (candidates.length === 0) {
      toast.error("Certificate link is not available.");
      return;
    }

    const href = await resolveValidCertificateHref(cert);
    console.log("[CERTIFICATE] Selected URL", href);

    if (!href) {
      toast.error("Certificate file not found.");
      return;
    }

    const newTab = window.open("", "_blank", "noopener,noreferrer");
    if (newTab) {
      newTab.location.href = href;
    } else {
      window.location.href = href;
    }
  };

  return (
    <section id="certifications" className="group relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuously sharpening the craft with modern credentials."
          description="I keep learning across design systems, cloud architecture, and applied AI so the work stays current and practical."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <GlassCard className="flex h-full flex-col p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-200">
                  {index % 2 === 0 ? <Award size={20} className="text-amber-300" /> : <ShieldCheck size={20} className="text-sky-300" />}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{cert.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{cert.issuer}</p>
                <p className="mt-6 text-sm font-medium uppercase tracking-[0.25em] text-violet-200">{cert.date}</p>
                {(() => {
                  const certificateHref = getCertificateHrefCandidates(cert)[0] ?? null;

                  if (certificateHref) {
                    return (
                      <a
                        href={certificateHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => void handleCertificateClick(event, cert)}
                        className="mt-6 inline-flex items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100 transition hover:bg-violet-500/20"
                      >
                        View Certificate
                      </a>
                    );
                  }

                  return (
                    <button
                      type="button"
                      disabled
                      className="mt-6 inline-flex cursor-not-allowed items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100/70 opacity-70"
                    >
                      Certificate unavailable
                    </button>
                  );
                })()}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Certifications")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </section>
  );
}
