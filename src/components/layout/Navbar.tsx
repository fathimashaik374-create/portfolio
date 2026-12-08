"use client";

import { portfolioData } from "@/data/portfolio";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onDownloadResume: () => void;
}

export function Navbar({ onDownloadResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-pink-100/90 bg-white/85 shadow-sm backdrop-blur-lg"
          : "border-b border-transparent bg-white/60 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 font-display text-sm font-bold text-white shadow-sm transition-transform group-hover:scale-105">
            {portfolioData.personal.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-slate-900 sm:text-base">
              {portfolioData.personal.displayName}
            </span>
            <span className="block text-[11px] font-medium text-pink-600">
              Data Analyst Portfolio
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-pink-50 text-pink-700"
                    : "text-slate-600 hover:bg-pink-50/60 hover:text-slate-900"
                }`}
              >
                {item.label}
                {isActive ? (
                  <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-pink-500" />
                ) : null}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-xl border border-pink-200 bg-pink-50/80 px-3.5 py-2 text-sm font-semibold text-pink-700 transition hover:border-pink-300 hover:bg-pink-100/80"
          >
            <Download className="h-4 w-4" />
            Resume
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-pink-700 hover:to-rose-600"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-pink-100 bg-white/90 p-2 text-slate-700 shadow-sm transition hover:bg-pink-50 lg:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {isMobileMenuOpen ? (
        <div className="border-t border-pink-100 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-lg lg:hidden">
          <div className="grid gap-1">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-pink-50 font-semibold text-pink-700"
                      : "text-slate-700 hover:bg-pink-50/60"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-pink-100 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onDownloadResume();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-4 py-2.5 text-sm font-semibold text-pink-700"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
