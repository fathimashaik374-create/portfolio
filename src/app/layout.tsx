import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: `${portfolioData.personal.displayName} | Aspiring Data Analyst & MCA Graduate`,
    template: `%s | ${portfolioData.personal.displayName}`,
  },
  description:
    "Personal portfolio of Fathima Shaik (Shaik Fathimabi), an MCA 2026 graduate seeking entry-level Data Analyst and Data Processing roles. Skilled in Python, SQL, Pandas, NumPy, MySQL, and Scikit-learn.",
  keywords: [
    "Fathima Shaik",
    "Shaik Fathimabi",
    "Data Analyst Portfolio",
    "Entry-Level Data Analyst",
    "Data Processing",
    "MCA Graduate 2026",
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "MySQL",
    "Scikit-learn",
    "Rise Krishna Sai Prakasam Group of Institutions",
  ],
  authors: [{ name: portfolioData.personal.displayName }],
  creator: portfolioData.personal.displayName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${portfolioData.personal.displayName} | Aspiring Data Analyst`,
    description:
      "MCA graduate skilled in Python, SQL, data cleaning, exploratory data analysis, and machine learning.",
    siteName: `${portfolioData.personal.displayName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personal.displayName} | Aspiring Data Analyst`,
    description:
      "MCA 2026 graduate seeking Data Analyst & Data Processing opportunities.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FDF2F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans text-slate-800">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-pink-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
