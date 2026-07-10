import { Mail, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";

export function Footer() {
  const { content, editMode, setActivePanel } = usePortfolioEditor();

  return (
    <footer className="group relative border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">{content.footer.copyright}</p>
        <div className="flex items-center gap-4 text-slate-300">
          {content.socialLinks.map((link) => {
            const Icon = link.label === "GitHub" ? FaGithub : link.label === "LinkedIn" ? FaLinkedin : Mail;
            const iconClass = link.label === "GitHub" ? "text-slate-100" : link.label === "LinkedIn" ? "text-sky-500" : "text-rose-400";
            return (
              <a key={link.id} href={link.url} className="inline-flex items-center gap-2 transition hover:text-white">
                <Icon size={18} className={iconClass} />
                <span className="text-sm font-semibold">{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
      {editMode && (
        <button
          onClick={() => setActivePanel("Footer")}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
        >
          <Sparkles size={14} />
        </button>
      )}
    </footer>
  );
}
