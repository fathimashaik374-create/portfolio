"use client";

import { portfolioData } from "@/data/portfolio";
import { Download, FileText, Printer, X } from "lucide-react";
import { useEffect } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-pink-100 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-5 flex items-start justify-between gap-4 border-b border-pink-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                Resume Preview — {portfolioData.personal.legalName}
              </h3>
              <p className="text-xs text-slate-500">
                Add your PDF at{" "}
                <code className="rounded bg-pink-50 px-1.5 py-0.5 font-mono text-[11px] text-pink-700">
                  public{portfolioData.personal.resumeFilePath}
                </code>{" "}
                for direct one-click PDF download.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-pink-50 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 text-sm text-slate-700">
          <div className="border-b border-slate-100 pb-4">
            <h4 className="font-display text-xl font-bold text-slate-900">
              {portfolioData.personal.legalName} ({portfolioData.personal.displayName})
            </h4>
            <p className="mt-1 font-medium text-pink-700">
              {portfolioData.personal.headline}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {portfolioData.contact.email} • {portfolioData.contact.phone} •{" "}
              {portfolioData.contact.linkedinHandle}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Career Objective
            </h5>
            <p className="mt-1.5 leading-relaxed">{portfolioData.about.summary}</p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Education
            </h5>
            {portfolioData.education.map((edu) => (
              <div key={edu.id} className="mt-1.5 flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-600">{edu.institution}</p>
                </div>
                <span className="font-mono text-xs font-medium text-pink-700">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical Skills
            </h5>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {portfolioData.skills.map((skill) => (
                <p key={skill.id} className="text-xs leading-relaxed">
                  <span className="font-semibold text-slate-900">{skill.title}:</span>{" "}
                  {skill.items.join(", ")}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Featured Project
            </h5>
            {portfolioData.projects
              .filter((p) => !p.isPlaceholder)
              .map((project) => (
                <div key={project.id} className="mt-1.5">
                  <p className="font-semibold text-slate-900">{project.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>
              ))}
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Soft Skills & Certifications
            </h5>
            <p className="mt-1.5 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Soft Skills:</span>{" "}
              {portfolioData.about.softSkills.join(", ")}
            </p>
            {portfolioData.certifications
              .filter((c) => !c.isPlaceholder)
              .map((cert) => (
                <p key={cert.id} className="mt-1 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">{cert.title}</span> —{" "}
                  {cert.issuer}
                </p>
              ))}
          </div>
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-pink-100 pt-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-pink-700 hover:to-rose-600"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <Download className="h-4 w-4 text-pink-600" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
