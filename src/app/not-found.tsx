import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFFDFD] px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-pink-100/70 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />
      </div>

      <div className="glass-surface w-full max-w-lg rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/20">
          <Compass className="h-7 w-7" />
        </div>

        <p className="font-mono text-sm font-bold uppercase tracking-widest text-pink-600">
          Error 404
        </p>

        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Return to Fathima Shaik&apos;s Data Analyst portfolio to explore
          projects, skills, and contact details.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:from-pink-700 hover:to-rose-600"
          >
            <Home className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-pink-50"
          >
            <ArrowLeft className="h-4 w-4 text-pink-600" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
