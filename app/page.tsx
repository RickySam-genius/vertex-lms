import Link from "next/link";
import type { ReactNode } from "react";
import { HeroSearch } from "@/components/home/hero-search";
import {
  BellIcon,
  ClockIcon,
  LevelBarsIcon,
  ModulesIcon,
} from "@/components/ui/icons";
import { VertexLogo } from "@/components/ui/logo";

interface FeaturedCourse {
  slug: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  modulesCount: number;
  icon: ReactNode;
}

const FEATURED_COURSES: FeaturedCourse[] = [
  {
    slug: "nextjs-for-production",
    title: "Next.js for Production",
    description: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    modulesCount: 12,
    icon: (
      <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#0B0F19] text-white shadow-sm">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 17V7l10.5 13M17 7v6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
  },
  {
    slug: "docker-essentials",
    title: "Docker Essentials",
    description:
      "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    modulesCount: 8,
    icon: (
      <div className="flex h-11 w-11 items-center justify-center">
        <svg viewBox="0 0 48 40" className="h-10 w-11" aria-hidden="true">
          <g fill="#2496ED" stroke="#0F172A" strokeWidth="1.2">
            <rect x="10" y="13" width="5.5" height="5" rx="0.8" />
            <rect x="16.5" y="13" width="5.5" height="5" rx="0.8" />
            <rect x="23" y="13" width="5.5" height="5" rx="0.8" />
            <rect x="16.5" y="7" width="5.5" height="5" rx="0.8" />
            <rect x="23" y="7" width="5.5" height="5" rx="0.8" />
            <rect x="23" y="1" width="5.5" height="5" rx="0.8" />
            <rect x="3.5" y="13" width="5.5" height="5" rx="0.8" />
            <path d="M2 20h31.5c1.5 0 3.2-.6 4.4-1.8 1.5-1.5 2-3.5 1.8-5.2 2.2 1.2 3.8 3.2 4 5.5.2 1.8-.4 3.5-1.6 4.7 1.8.4 3.4 1.3 4.4 2.4-1.5 1.4-3.8 2-6.2 1.7-3.4 6.2-10.2 9.7-18.3 9.7C11.2 37 2 30.8 2 21.5V20Z" />
          </g>
          <circle cx="11.5" cy="27" r="1.4" fill="#0F172A" />
        </svg>
      </div>
    ),
  },
  {
    slug: "typescript-deep-dive",
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    modulesCount: 10,
    icon: (
      <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#2D79C7] text-white shadow-sm">
        <span className="font-sans text-[18px] font-bold tracking-tight">
          TS
        </span>
      </div>
    ),
  },
];

const BOTTOM_BARS = [
  "h-16",
  "h-24",
  "h-20",
  "h-32",
  "h-24",
  "h-28",
  "h-14",
  "h-10",
  "h-14",
  "h-20",
  "h-28",
  "h-24",
  "h-32",
  "h-20",
  "h-24",
  "h-16",
];

export default function HomePage() {
  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[#FAF3ED] text-neutral-900"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, rgba(15, 23, 42, 0.03) 0px, rgba(15, 23, 42, 0.03) 1px, transparent 1px, transparent 10px)",
      }}
    >
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col border-x border-neutral-200/60 bg-surface-canvas">
        {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-neutral-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 sm:gap-10">
            <Link href="/" className="inline-flex items-center">
              <VertexLogo markClassName="h-6 w-6" />
            </Link>
            <nav aria-label="Primary" className="flex items-center gap-6">
              <Link
                href="/courses"
                className="text-body font-medium text-neutral-700 transition-colors hover:text-neutral-900"
              >
                Courses
              </Link>
              <Link
                href="/my-learning"
                className="text-body font-medium text-neutral-700 transition-colors hover:text-neutral-900"
              >
                My Learning
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            >
              <BellIcon className="h-[18px] w-[18px]" />
            </button>
            <div
              aria-label="User profile"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-900 text-xs font-semibold text-white"
            >
              AL
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-4xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-20 lg:px-8">
          <div className="inline-flex items-center rounded-full border border-primary-200/80 bg-primary-100/60 px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-primary-600 uppercase">
            Intelligent Learning
          </div>

          <h1 className="mx-auto mt-6 max-w-2xl font-serif text-[40px] font-bold leading-[1.12] tracking-[-0.02em] text-neutral-900 sm:text-[52px]">
            Search your learning
            <br />
            in plain English.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-neutral-500 sm:text-[17px]">
            Vertex understands what you want to learn and finds the exact
            lessons across all your courses.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-[10px] bg-primary-500 px-6 py-3 text-[15px] font-medium text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.45)] transition-colors hover:bg-primary-600"
            >
              Explore Courses
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10">
            <HeroSearch />
          </div>
        </section>

        {/* All Courses Section */}
        <section className="border-t border-neutral-200/60">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-[26px] font-bold tracking-[-0.015em] text-neutral-900 sm:text-[28px]">
                All Courses
              </h2>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-body font-medium text-primary-500 transition-colors hover:text-primary-600"
              >
                View all courses
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {FEATURED_COURSES.map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[16px] border border-neutral-200/80 bg-white p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] transition-all hover:border-neutral-300 hover:shadow-md"
                >
                  <div>
                    <div>{course.icon}</div>
                    <h3 className="mt-5 text-[18px] font-semibold leading-snug text-neutral-900 group-hover:text-primary-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-body leading-relaxed text-neutral-500">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 text-small text-neutral-500">
                    <span className="inline-flex items-center gap-1.5">
                      <LevelBarsIcon className="h-3.5 w-3.5 text-neutral-400" />
                      {course.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 text-neutral-400" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ModulesIcon className="h-3.5 w-3.5 text-neutral-400" />
                      {course.modulesCount} modules
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Callout */}
        <section className="mx-auto max-w-6xl px-4 pb-28 pt-2 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-neutral-200/70" />
            <p className="inline-flex items-center gap-2 text-body text-neutral-500">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-primary-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m12 3 2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8L3.5 9.1l5.9-.8L12 3Z"
                />
              </svg>
              <span>New courses and lessons added every week.</span>
            </p>
            <div className="h-px flex-1 bg-neutral-200/70" />
          </div>
        </section>
      </main>

      {/* Decorative Bottom Gradient Bars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex h-32 items-end overflow-hidden opacity-75"
      >
        {BOTTOM_BARS.map((heightClass, idx) => (
          <div
            key={idx}
            className={`flex-1 ${heightClass} bg-gradient-to-t from-primary-300/60 via-primary-200/30 to-transparent`}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
