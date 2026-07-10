import { Sparkles } from "lucide-react";
import Link from "next/link";

import { usePortfolioEditor } from "@/components/editor/portfolio-editor";

export function Navbar() {
  const { content } = usePortfolioEditor();

  return (
    <header className="group sticky top-0 z-50 border-b border-white/10 bg-[#030014]/80 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link href="#home" className="flex items-center gap-3 justify-self-start text-sm font-semibold tracking-[0.25em] text-white uppercase">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/15 text-violet-200">
            <Sparkles size={18} />
          </span>
          {content.navbar.brand}
        </Link>

        <nav className="hidden items-center justify-center gap-7 text-sm text-slate-300 md:flex">
          {content.navbar.items.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end" />
      </div>
    </header>
  );
}
