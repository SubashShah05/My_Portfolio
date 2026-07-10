"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { Edit3, Plus, Trash2, X, LogOut, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  createId,
  defaultPortfolioContent,
  type Certification,
  type PortfolioContent,
  type Project,
  type Skill,
  type SocialLink,
} from "@/lib/portfolio-content";
import { skillIconOptions, SkillIcon } from "@/lib/skill-icons";

const isDev = process.env.NODE_ENV === "development";

interface PortfolioEditorContextValue {
  editMode: boolean;
  setEditMode: (value: boolean | ((value: boolean) => boolean)) => void;
  activePanel: string | null;
  setActivePanel: (value: string | null) => void;
  content: PortfolioContent;
  updateContent: <K extends keyof PortfolioContent>(key: K, value: PortfolioContent[K]) => void;
  handleFileUpload: (event: ChangeEvent<HTMLInputElement>, type: "image" | "resume") => void;
  addSkill: () => void;
  updateSkill: (id: string, patch: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, patch: Partial<Certification>) => void;
  deleteCertification: (id: string) => void;
  addSocialLink: () => void;
  updateSocialLink: (id: string, patch: Partial<SocialLink>) => void;
  deleteSocialLink: (id: string) => void;
  isAuthenticated: boolean;
  isSaving: boolean;
  saveContent: () => Promise<void>;
  logout: () => Promise<void>;
}

const PortfolioEditorContext = createContext<PortfolioEditorContextValue | null>(null);

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm text-slate-300">
      <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-slate-500">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none"
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm text-slate-300">
      <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-slate-500">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none"
      />
    </label>
  );
}

function normalizePortfolioContent(value?: Partial<PortfolioContent> | null): PortfolioContent {
  const heroStats = Array.isArray(value?.hero?.stats) && value.hero.stats.length > 0 ? value.hero.stats : defaultPortfolioContent.hero.stats;

  return {
    ...defaultPortfolioContent,
    ...value,
    hero: {
      ...defaultPortfolioContent.hero,
      ...value?.hero,
      stats: heroStats,
    },
  } as PortfolioContent;
}

async function parseJsonResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("content-type") ?? "";
  const text = await response.text();

  if (!text) {
    throw new Error("Empty response body");
  }

  if (!contentType.includes("application/json") && !contentType.includes("+json")) {
    throw new Error(`Expected JSON response, received ${contentType || "unknown content type"}`);
  }

  try {
    return JSON.parse(text) as T;
  } catch (error) {
    throw new Error(`Invalid JSON response: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function PortfolioEditor({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [content, setContent] = useState<PortfolioContent>(() => normalizePortfolioContent(defaultPortfolioContent));
  const [editMode, setEditMode] = useState(false);
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/verify", {
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          setIsAuthenticated(false);
          return;
        }

        try {
          await parseJsonResponse<{ authenticated?: boolean }>(response);
          setIsAuthenticated(true);
        } catch {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  // Load portfolio content
  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch("/api/portfolio");
        if (response.ok) {
          try {
            const data = await parseJsonResponse<PortfolioContent>(response);
            setContent(normalizePortfolioContent(data));
          } catch {
            setContent(defaultPortfolioContent);
          }
        }
      } catch {
        setContent(defaultPortfolioContent);
      }
    };

    void loadContent();
  }, []);

  // Update meta tags
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = content.seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", content.seo.description);
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      meta.setAttribute("content", content.seo.description);
      document.head.appendChild(meta);
    }

    const keywords = document.querySelector('meta[name="keywords"]');
    if (keywords) {
      keywords.setAttribute("content", content.seo.keywords.join(", "));
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "keywords");
      meta.setAttribute("content", content.seo.keywords.join(", "));
      document.head.appendChild(meta);
    }
  }, [content.seo]);

  const updateContent = <K extends keyof PortfolioContent>(key: K, value: PortfolioContent[K]) => {
    setContent((current) => ({ ...current, [key]: value }));
  };

  const saveContent = async () => {
    if (!isAuthenticated) {
      toast.error("You must be logged in to save changes");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(normalizePortfolioContent(content)),
      });

      if (!response.ok) {
        try {
          const error = await parseJsonResponse<{ error?: string }>(response);
          toast.error(error.error || "Failed to save portfolio");
        } catch {
          toast.error("Failed to save portfolio");
        }
        setIsSaving(false);
        return;
      }

      toast.success("Portfolio saved successfully!");
      setIsSaving(false);
    } catch (error) {
      console.error("Save error:", error);
      toast.error("An error occurred while saving");
      setIsSaving(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      });
      setIsAuthenticated(false);
      setEditMode(false);
      setActivePanel(null);
      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>, type: "image" | "resume") => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (type === "image") {
        updateContent("profileImage", result);
      } else {
        updateContent("resumeFile", result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProjectImageUpload = (event: ChangeEvent<HTMLInputElement>, projectId: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      updateProject(projectId, { image: result });
    };
    reader.readAsDataURL(file);
  };

  const handleCertificationFileUpload = (event: ChangeEvent<HTMLInputElement>, certificationId: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      updateCertification(certificationId, { file: result, link: result });
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    setContent((current) => ({
      ...current,
      skills: [...current.skills, { id: createId("skill"), name: "New Skill", icon: skillIconOptions[0].value }],
    }));
  };

  const updateSkill = (id: string, patch: Partial<Skill>) => {
    setContent((current) => ({
      ...current,
      skills: current.skills.map((skill) => (skill.id === id ? { ...skill, ...patch } : skill)),
    }));
  };

  const deleteSkill = (id: string) => {
    setContent((current) => ({ ...current, skills: current.skills.filter((skill) => skill.id !== id) }));
  };

  const addProject = () => {
    setContent((current) => ({
      ...current,
      projects: [
        ...current.projects,
        {
          id: createId("project"),
          title: "New Project",
          description: "Project description",
          stack: ["React"],
          image: "/project-1.svg",
          github: "https://github.com",
          live: "https://example.com",
        },
      ],
    }));
  };

  const updateProject = (id: string, patch: Partial<Project>) => {
    setContent((current) => ({
      ...current,
      projects: current.projects.map((project) => (project.id === id ? { ...project, ...patch } : project)),
    }));
  };

  const deleteProject = (id: string) => {
    setContent((current) => ({ ...current, projects: current.projects.filter((project) => project.id !== id) }));
  };

  const addCertification = () => {
    setContent((current) => ({
      ...current,
      certifications: [
        ...current.certifications,
        {
          id: createId("cert"),
          name: "New Certification",
          issuer: "Issuer",
          date: "Month Year",
          link: "#",
        },
      ],
    }));
  };

  const updateCertification = (id: string, patch: Partial<Certification>) => {
    setContent((current) => ({
      ...current,
      certifications: current.certifications.map((cert) => (cert.id === id ? { ...cert, ...patch } : cert)),
    }));
  };

  const deleteCertification = (id: string) => {
    setContent((current) => ({ ...current, certifications: current.certifications.filter((cert) => cert.id !== id) }));
  };

  const addSocialLink = () => {
    setContent((current) => ({
      ...current,
      socialLinks: [...current.socialLinks, { id: createId("social"), label: "New Link", url: "https://" }],
    }));
  };

  const updateSocialLink = (id: string, patch: Partial<SocialLink>) => {
    setContent((current) => ({
      ...current,
      socialLinks: current.socialLinks.map((link) => (link.id === id ? { ...link, ...patch } : link)),
    }));
  };

  const deleteSocialLink = (id: string) => {
    setContent((current) => ({ ...current, socialLinks: current.socialLinks.filter((link) => link.id !== id) }));
  };

  const value = useMemo<PortfolioEditorContextValue>(
    () => ({
      editMode,
      setEditMode: (newValue) => {
        if (!isAuthenticated) {
          toast.error("You must be logged in to edit");
          return;
        }
        setEditMode(typeof newValue === "function" ? newValue(editMode) : newValue);
      },
      activePanel,
      setActivePanel,
      content,
      updateContent,
      handleFileUpload,
      addSkill,
      updateSkill,
      deleteSkill,
      addProject,
      updateProject,
      deleteProject,
      addCertification,
      updateCertification,
      deleteCertification,
      addSocialLink,
      updateSocialLink,
      deleteSocialLink,
      isAuthenticated,
      isSaving,
      saveContent,
      logout,
    }),
    [editMode, activePanel, content, isAuthenticated, isSaving, handleFileUpload, saveContent, logout],
  );

  const heroStats = Array.isArray(content.hero?.stats) && content.hero.stats.length > 0 ? content.hero.stats : defaultPortfolioContent.hero.stats;

  const renderPanel = () => {
    if (!activePanel) return null;

    return (
      <div className="fixed inset-0 z-80 flex justify-end bg-slate-950/70 backdrop-blur-sm">
        <div className="h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#050816] p-6 text-white shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Edit {activePanel}</h2>
            <button onClick={() => setActivePanel(null)} className="rounded-full border border-white/10 p-2">
              <X size={18} />
            </button>
          </div>

          {activePanel === "Hero" && (
            <div className="space-y-4">
              <Field label="Badge" value={content.hero.badge} onChange={(value) => updateContent("hero", { ...content.hero, badge: value })} />
              <Field label="Name" value={content.hero.name} onChange={(value) => updateContent("hero", { ...content.hero, name: value })} />
              <Field label="Title" value={content.hero.title} onChange={(value) => updateContent("hero", { ...content.hero, title: value })} />
              <TextAreaField label="Description" value={content.hero.description} onChange={(value) => updateContent("hero", { ...content.hero, description: value })} />
              <Field label="Primary CTA" value={content.hero.primaryCta} onChange={(value) => updateContent("hero", { ...content.hero, primaryCta: value })} />
              <Field label="Secondary CTA" value={content.hero.secondaryCta} onChange={(value) => updateContent("hero", { ...content.hero, secondaryCta: value })} />
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <label className="mb-3 block text-sm text-slate-300">Profile Image</label>
                <div className="flex items-center gap-3">
                  <img src={content.profileImage} alt="Preview" className="h-16 w-16 rounded-full object-cover" />
                  <label className="cursor-pointer rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-sm text-violet-100">
                    <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(event) => handleFileUpload(event, "image")} />
                    Upload Image
                  </label>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <label className="mb-3 block text-sm text-slate-300">Resume</label>
                <label className="cursor-pointer rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-sm text-violet-100">
                  <input type="file" accept="application/pdf" className="hidden" onChange={(event) => handleFileUpload(event, "resume")} />
                  Upload Resume PDF
                </label>
                {content.resumeFile && <p className="mt-2 text-xs text-slate-400">Resume ready: {content.resumeFile.startsWith("data:application/pdf") ? "PDF uploaded" : "Current file"}</p>}
              </div>
            </div>
          )}

          {activePanel === "About" && (
            <div className="space-y-4">
              <Field label="Eyebrow" value={content.about.eyebrow} onChange={(value) => updateContent("about", { ...content.about, eyebrow: value })} />
              <Field label="Title" value={content.about.title} onChange={(value) => updateContent("about", { ...content.about, title: value })} />
              <TextAreaField label="Description" value={content.about.description} onChange={(value) => updateContent("about", { ...content.about, description: value })} />
              {content.about.points.map((point, index) => (
                <TextAreaField key={`${point}-${index}`} label={`Point ${index + 1}`} value={point} onChange={(value) => {
                  const nextPoints = [...content.about.points];
                  nextPoints[index] = value;
                  updateContent("about", { ...content.about, points: nextPoints });
                }} />
              ))}
            </div>
          )}

          {activePanel === "Skills" && (
            <div className="space-y-4">
              {content.skills.map((skill) => (
                <div key={skill.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold">Skill</span>
                    <button onClick={() => deleteSkill(skill.id)} className="rounded-full border border-white/10 p-2 text-rose-300">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <Field label="Name" value={skill.name} onChange={(value) => updateSkill(skill.id, { name: value })} />
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <label className="mb-2 block text-sm text-slate-300">Icon</label>
                    <div className="grid grid-cols-2 gap-2">
                      {skillIconOptions.map((option) => {
                        const isActive = option.value === skill.icon;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => updateSkill(skill.id, { icon: option.value })}
                            className={`flex items-center gap-2 rounded-xl border px-2 py-2 text-left text-sm transition ${isActive ? "border-violet-400/40 bg-violet-500/10 text-violet-100" : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/20"}`}
                          >
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                              <SkillIcon icon={option.value} className="h-3.5 w-3.5" />
                            </span>
                            <span>{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={addSkill} className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-100">
                <Plus size={16} /> Add Skill
              </button>
            </div>
          )}

          {activePanel === "Projects" && (
            <div className="space-y-4">
              {content.projects.map((project) => (
                <div key={project.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold">Project</span>
                    <button onClick={() => deleteProject(project.id)} className="rounded-full border border-white/10 p-2 text-rose-300">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <Field label="Title" value={project.title} onChange={(value) => updateProject(project.id, { title: value })} />
                  <TextAreaField label="Description" value={project.description} onChange={(value) => updateProject(project.id, { description: value })} />
                  <Field label="Stack (comma separated)" value={project.stack.join(", ")} onChange={(value) => updateProject(project.id, { stack: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <label className="mb-2 block text-sm text-slate-300">Project Image</label>
                    <div className="flex items-center gap-3">
                      <img src={project.image} alt={project.title} className="h-14 w-14 rounded-xl object-cover" />
                      <label className="cursor-pointer rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-sm text-violet-100">
                        <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(event) => handleProjectImageUpload(event, project.id)} />
                        Upload Image
                      </label>
                    </div>
                  </div>
                  <Field label="GitHub URL" value={project.github} onChange={(value) => updateProject(project.id, { github: value })} />
                  <Field label="Live Demo URL" value={project.live} onChange={(value) => updateProject(project.id, { live: value })} />
                </div>
              ))}
              <button onClick={addProject} className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-100">
                <Plus size={16} /> Add Project
              </button>
            </div>
          )}

          {activePanel === "Certifications" && (
            <div className="space-y-4">
              {content.certifications.map((cert) => (
                <div key={cert.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold">Certification</span>
                    <button onClick={() => deleteCertification(cert.id)} className="rounded-full border border-white/10 p-2 text-rose-300">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <Field label="Name" value={cert.name} onChange={(value) => updateCertification(cert.id, { name: value })} />
                  <Field label="Issuer" value={cert.issuer} onChange={(value) => updateCertification(cert.id, { issuer: value })} />
                  <Field label="Date" value={cert.date} onChange={(value) => updateCertification(cert.id, { date: value })} />
                  <Field label="View Certificate Link" value={cert.link} onChange={(value) => updateCertification(cert.id, { link: value })} />
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <label className="mb-2 block text-sm text-slate-300">Certificate File</label>
                    <label className="cursor-pointer rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-sm text-violet-100">
                      <input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" className="hidden" onChange={(event) => handleCertificationFileUpload(event, cert.id)} />
                      Upload File
                    </label>
                    {cert.file && <p className="mt-2 text-xs text-slate-400">Asset attached</p>}
                  </div>
                </div>
              ))}
              <button onClick={addCertification} className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-100">
                <Plus size={16} /> Add Certification
              </button>
            </div>
          )}

          {activePanel === "Statistics" && (
            <div className="space-y-4">
              {heroStats.map((stat, index) => (
                <div key={`${stat.label}-${index}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Field
                    label={`Value ${index + 1}`}
                    value={stat.value}
                    onChange={(value) => updateContent("hero", {
                      ...content.hero,
                      stats: heroStats.map((item, itemIndex) => (itemIndex === index ? { ...item, value } : item)),
                    })}
                  />
                  <Field
                    label={`Title ${index + 1}`}
                    value={stat.label}
                    onChange={(value) => updateContent("hero", {
                      ...content.hero,
                      stats: heroStats.map((item, itemIndex) => (itemIndex === index ? { ...item, label: value } : item)),
                    })}
                  />
                </div>
              ))}
            </div>
          )}

          {activePanel === "Contact" && (
            <div className="space-y-4">
              <Field label="Eyebrow" value={content.contact.eyebrow} onChange={(value) => updateContent("contact", { ...content.contact, eyebrow: value })} />
              <Field label="Title" value={content.contact.title} onChange={(value) => updateContent("contact", { ...content.contact, title: value })} />
              <TextAreaField label="Description" value={content.contact.description} onChange={(value) => updateContent("contact", { ...content.contact, description: value })} />
              <Field label="Email" value={content.contact.email} onChange={(value) => updateContent("contact", { ...content.contact, email: value })} />
              <Field label="Button Label" value={content.contact.buttonLabel} onChange={(value) => updateContent("contact", { ...content.contact, buttonLabel: value })} />
            </div>
          )}

          {activePanel === "Footer" && (
            <div className="space-y-4">
              <Field label="Copyright" value={content.footer.copyright} onChange={(value) => updateContent("footer", { ...content.footer, copyright: value })} />
            </div>
          )}

          {activePanel === "Navbar" && (
            <div className="space-y-4">
              <Field label="Brand" value={content.navbar.brand} onChange={(value) => updateContent("navbar", { ...content.navbar, brand: value })} />
              {content.navbar.items.map((item, index) => (
                <div key={`${item.label}-${index}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Field label="Label" value={item.label} onChange={(value) => {
                    const nextItems = [...content.navbar.items];
                    nextItems[index] = { ...item, label: value };
                    updateContent("navbar", { ...content.navbar, items: nextItems });
                  }} />
                  <Field label="Href" value={item.href} onChange={(value) => {
                    const nextItems = [...content.navbar.items];
                    nextItems[index] = { ...item, href: value };
                    updateContent("navbar", { ...content.navbar, items: nextItems });
                  }} />
                </div>
              ))}
            </div>
          )}

          {activePanel === "SEO" && (
            <div className="space-y-4">
              <Field label="Title" value={content.seo.title} onChange={(value) => updateContent("seo", { ...content.seo, title: value })} />
              <TextAreaField label="Description" value={content.seo.description} onChange={(value) => updateContent("seo", { ...content.seo, description: value })} />
              <Field label="Keywords (comma separated)" value={content.seo.keywords.join(", ")} onChange={(value) => updateContent("seo", { ...content.seo, keywords: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
            </div>
          )}

          {activePanel === "Social" && (
            <div className="space-y-4">
              {content.socialLinks.map((link) => (
                <div key={link.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold">Link</span>
                    <button onClick={() => deleteSocialLink(link.id)} className="rounded-full border border-white/10 p-2 text-rose-300">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <Field label="Label" value={link.label} onChange={(value) => updateSocialLink(link.id, { label: value })} />
                  <Field label="URL" value={link.url} onChange={(value) => updateSocialLink(link.id, { url: value })} />
                </div>
              ))}
              <button onClick={addSocialLink} className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-100">
                <Plus size={16} /> Add Social Link
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const editTargets = ["Hero", "About", "Skills", "Projects", "Certifications", "Statistics", "Contact", "Footer", "Navbar", "SEO", "Social"];

  return (
    <PortfolioEditorContext.Provider value={value}>
      {/* Admin floating menu */}
      {isAuthenticated && (
        <div className="fixed right-4 top-4 z-90 flex flex-col gap-3">
          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 text-sm text-violet-100 transition hover:border-violet-400/50 hover:bg-violet-500/20 shadow-lg"
              title="Enable edit mode"
            >
              <Edit3 size={16} />
              <span>Edit</span>
            </button>
          )}

          {editMode && (
            <>
              <button
                onClick={saveContent}
                disabled={isSaving}
                className="flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/10 px-4 py-2.5 text-sm text-green-100 transition hover:border-green-400/50 hover:bg-green-500/20 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                title="Save all changes"
              >
                <Save size={16} />
                <span>{isSaving ? "Saving..." : "Save"}</span>
              </button>

              <button
                onClick={() => setEditMode(false)}
                className="flex items-center gap-2 rounded-full border border-slate-400/30 bg-slate-500/10 px-4 py-2.5 text-sm text-slate-100 transition hover:border-slate-400/50 hover:bg-slate-500/20 shadow-lg"
                title="Exit edit mode"
              >
                <X size={16} />
                <span>Done</span>
              </button>

              {/* Edit sections menu for development */}
              {isDev && (
                <div className="rounded-2xl border border-white/10 bg-[#050816]/90 p-3 text-xs text-slate-300 backdrop-blur max-w-xs">
                  <p className="mb-2 font-semibold text-white">Editable Sections</p>
                  <div className="flex flex-wrap gap-2">
                    {editTargets.map((target) => (
                      <button
                        key={target}
                        onClick={() => setActivePanel(target)}
                        className="rounded-full border border-white/10 bg-white/5 px-2 py-1 hover:bg-white/10 transition"
                      >
                        {target}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-100 transition hover:border-rose-400/50 hover:bg-rose-500/20 shadow-lg"
            title="Logout"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}

      <div className="relative">
        {children}
        {editMode && (
          <div className="pointer-events-none fixed inset-0 z-70">
            {editTargets.map((target) => (
              <div key={target} className="pointer-events-none absolute inset-0">
                <button
                  onClick={() => setActivePanel(target)}
                  className="pointer-events-auto absolute right-4 top-24 rounded-full border border-violet-400/30 bg-violet-500/10 p-2 text-violet-100 shadow-lg hover:bg-violet-500/20 transition"
                  style={{ top: `${24 + editTargets.indexOf(target) * 48}px` }}
                  title={`Edit ${target}`}
                >
                  <Edit3 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {renderPanel()}
    </PortfolioEditorContext.Provider>
  );
}

export function usePortfolioEditor() {
  const context = useContext(PortfolioEditorContext);
  if (!context) {
    throw new Error("usePortfolioEditor must be used within a PortfolioEditor provider");
  }
  return context;
}
