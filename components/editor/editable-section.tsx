"use client";

import { Edit3 } from "lucide-react";

import { usePortfolioEditor } from "./portfolio-editor";

export function EditableSection({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  const { editMode, setActivePanel } = usePortfolioEditor();

  return (
    <div className={`group relative ${className ?? ""}`}>
      {children}
      {editMode && (
        <button
          onClick={() => setActivePanel(title)}
          className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-[#050816]/80 p-2 text-violet-100 opacity-0 transition group-hover:opacity-100"
          aria-label={`Edit ${title}`}
        >
          <Edit3 size={14} />
        </button>
      )}
    </div>
  );
}
