import { createElement, type ComponentType, type SVGProps } from "react";
import {
  BrainCircuit,
  Blocks,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe2,
  HardDrive,
  Layers3,
  MonitorPlay,
  Palette,
  PenTool,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";
import { FaCss3Alt, FaDocker, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { SiExpress, SiMongodb, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";

export type SkillIconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export const skillIconOptions: Array<{ value: string; label: string; Icon: SkillIconComponent }> = [
  { value: "lucide:Code2", label: "Code", Icon: Code2 },
  { value: "lucide:Palette", label: "Design", Icon: Palette },
  { value: "lucide:Database", label: "Database", Icon: Database },
  { value: "lucide:Cpu", label: "Systems", Icon: Cpu },
  { value: "lucide:Terminal", label: "Terminal", Icon: Terminal },
  { value: "lucide:Globe2", label: "Web", Icon: Globe2 },
  { value: "lucide:Sparkles", label: "AI", Icon: Sparkles },
  { value: "lucide:Workflow", label: "Workflow", Icon: Workflow },
  { value: "lucide:Rocket", label: "Launch", Icon: Rocket },
  { value: "lucide:Blocks", label: "Components", Icon: Blocks },
  { value: "lucide:ShieldCheck", label: "Security", Icon: ShieldCheck },
  { value: "lucide:Cloud", label: "Cloud", Icon: Cloud },
  { value: "lucide:ServerCog", label: "Server", Icon: ServerCog },
  { value: "lucide:HardDrive", label: "Storage", Icon: HardDrive },
  { value: "lucide:MonitorPlay", label: "Media", Icon: MonitorPlay },
  { value: "lucide:PenTool", label: "UI", Icon: PenTool },
  { value: "lucide:Layers3", label: "Stack", Icon: Layers3 },
  { value: "lucide:BrainCircuit", label: "Intelligence", Icon: BrainCircuit },
  { value: "lucide:Wrench", label: "Tools", Icon: Wrench },
  { value: "react:FaHtml5", label: "HTML", Icon: FaHtml5 },
  { value: "react:FaCss3Alt", label: "CSS", Icon: FaCss3Alt },
  { value: "react:FaJs", label: "JavaScript", Icon: FaJs },
  { value: "react:FaReact", label: "React", Icon: FaReact },
  { value: "react:FaNodeJs", label: "Node.js", Icon: FaNodeJs },
  { value: "react:FaGitAlt", label: "Git", Icon: FaGitAlt },
  { value: "react:FaGithub", label: "GitHub", Icon: FaGithub },
  { value: "react:FaDocker", label: "Docker", Icon: FaDocker },
  { value: "simple:SiNextdotjs", label: "Next.js", Icon: SiNextdotjs },
  { value: "simple:SiTypescript", label: "TypeScript", Icon: SiTypescript },
  { value: "simple:SiTailwindcss", label: "Tailwind", Icon: SiTailwindcss },
  { value: "lucide:BrainCircuit", label: "AI", Icon: BrainCircuit },
  { value: "simple:SiExpress", label: "Express", Icon: SiExpress },
  { value: "simple:SiMongodb", label: "MongoDB", Icon: SiMongodb },
];

const iconRegistry: Record<string, SkillIconComponent> = Object.fromEntries(
  skillIconOptions.map((option) => [option.value, option.Icon]),
);

const skillIconColorMap: Record<string, string> = {
  HTML: "text-orange-400",
  CSS: "text-sky-500",
  JavaScript: "text-yellow-400",
  TypeScript: "text-sky-400",
  React: "text-cyan-400",
  "Next.js": "text-slate-100",
  "Node.js": "text-emerald-400",
  Express: "text-slate-400",
  MongoDB: "text-emerald-500",
  Tailwind: "text-cyan-400",
  Git: "text-orange-400",
  GitHub: "text-slate-100",
  Docker: "text-sky-500",
  "REST APIs": "text-violet-300",
  "Generative AI": "text-violet-300",
  AI: "text-violet-300",
};

export function getSkillIconComponent(icon: string | undefined) {
  if (!icon) return Sparkles;
  return iconRegistry[icon] ?? Sparkles;
}

export function getSkillIconColor(label: string) {
  return skillIconColorMap[label] ?? "text-violet-200";
}

export function SkillIcon({ icon, className }: { icon: string; className?: string }) {
  const IconComponent = getSkillIconComponent(icon);
  return createElement(IconComponent, { className });
}
