"use client";

import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Download,
  Github,
  LineChart,
  Linkedin,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";
import Image from "next/image";

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { personal, contact } = portfolioData;

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/90 bg-white/85 px-4 py-1.5 text-xs font-semibold text-pink-700 shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-pink-500" />
              <span>{personal.availabilityBadge}</span>
            </div>

            <p className="font-display text-lg font-semibold text-pink-600 sm:text-xl">
              {personal.heroGreeting}
            </p>

            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              {personal.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {personal.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-pink-200 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-pink-600" />
                Download Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-200 hover:text-pink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-pink-600" />
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-pink-100/90 pt-6 text-sm text-slate-600">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition hover:text-pink-600"
              >
                <Github className="h-4 w-4 text-pink-600" />
                GitHub
              </a>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition hover:text-pink-600"
              >
                <Linkedin className="h-4 w-4 text-pink-600" />
                LinkedIn
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 font-medium transition hover:text-pink-600"
              >
                <Mail className="h-4 w-4 text-pink-600" />
                {contact.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Soft ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-pink-200/60 via-rose-100/40 to-white blur-2xl"
              />

              <div className="glass-surface relative rounded-[2rem] p-5 sm:p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-pink-100 bg-gradient-to-b from-pink-50 via-white to-rose-50/70">
                  {personal.profileImage ? (
                    <Image
                      src={personal.profileImage}
                      alt={`${personal.displayName} — Aspiring Data Analyst`}
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 384px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="relative mb-5 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/20">
                        <span className="font-display text-3xl font-bold tracking-tight text-white">
                          {personal.initials}
                        </span>
                        <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-pink-100 text-pink-700 shadow-sm">
                          <UserRound className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="font-display text-lg font-bold text-slate-900">
                        {personal.displayName}
                      </p>
                      <p className="mt-1 text-xs font-medium text-pink-700">
                        {personal.careerGoal}
                      </p>
                      <span className="mt-4 inline-flex items-center rounded-full border border-pink-200 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-500">
                        Profile Photo Placeholder
                      </span>
                    </div>
                  )}
                </div>

                {/* Floating capability badges */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-pink-100 bg-white/90 px-3 py-2.5 shadow-sm">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                      <LineChart className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">
                        Python &amp; Pandas
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        Data Analysis
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-pink-100 bg-white/90 px-3 py-2.5 shadow-sm">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                      <Database className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">
                        SQL &amp; MySQL
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        Data Processing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
