import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CourseCard,
  LessonCard,
  LessonVideoCard,
  ResourceCard,
} from "@/components/ui/cards";
import {
  BellIcon,
  BookmarkIcon,
  ChevronRightIcon,
  ClockIcon,
  DocumentIcon,
  ExternalLinkIcon,
  LevelBarsIcon,
  PlayCircleIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/icons";
import { SearchInput, SelectInput } from "@/components/ui/input";
import { VertexLogo } from "@/components/ui/logo";
import {
  Breadcrumbs,
  Pagination,
  TopNav,
} from "@/components/ui/navigation";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatusIndicator } from "@/components/ui/status-indicator";

const primaryColors = [
  { name: "Primary 500", hex: "#F97316", bg: "bg-primary-500" },
  { name: "Primary 400", hex: "#FB923C", bg: "bg-primary-400" },
  { name: "Primary 300", hex: "#FDBA74", bg: "bg-primary-300" },
  { name: "Primary 200", hex: "#FED7AA", bg: "bg-primary-200" },
  { name: "Primary 100", hex: "#FFEEE5", bg: "bg-primary-100" },
];

const neutralColors = [
  { name: "Neutral 900", hex: "#0F172A", bg: "bg-neutral-900", border: "" },
  { name: "Neutral 700", hex: "#334155", bg: "bg-neutral-700", border: "" },
  { name: "Neutral 500", hex: "#64748B", bg: "bg-neutral-500", border: "" },
  { name: "Neutral 300", hex: "#CBD5E1", bg: "bg-neutral-300", border: "" },
  { name: "Neutral 200", hex: "#E2E8F0", bg: "bg-neutral-200", border: "" },
  { name: "Neutral 100", hex: "#F1F5F9", bg: "bg-neutral-100", border: "" },
  {
    name: "Neutral 50",
    hex: "#FAFAFC",
    bg: "bg-neutral-50",
    border: "border border-neutral-200",
  },
  {
    name: "White",
    hex: "#FFFFFF",
    bg: "bg-white",
    border: "border border-neutral-200",
  },
];

const typeScale = [
  {
    style: "Display 1",
    font: "Playfair Display",
    size: "48 / 56",
    weight: "Bold",
    use: "Page titles",
    className: "font-serif text-base font-bold",
  },
  {
    style: "Display 2",
    font: "Playfair Display",
    size: "36 / 44",
    weight: "Bold",
    use: "Section titles",
    className: "font-serif text-base font-bold",
  },
  {
    style: "Heading 1",
    font: "Inter",
    size: "28 / 36",
    weight: "Semi Bold",
    use: "Card titles",
    className: "font-sans text-base font-semibold",
  },
  {
    style: "Heading 2",
    font: "Inter",
    size: "22 / 30",
    weight: "Semi Bold",
    use: "Sub section",
    className: "font-sans text-base font-semibold",
  },
  {
    style: "Heading 3",
    font: "Inter",
    size: "18 / 26",
    weight: "Medium",
    use: "Small titles",
    className: "font-sans text-body font-medium",
  },
  {
    style: "Body Large",
    font: "Inter",
    size: "16 / 24",
    weight: "Regular",
    use: "Body copy",
    className: "font-sans text-body font-normal",
  },
  {
    style: "Body",
    font: "Inter",
    size: "14 / 20",
    weight: "Regular",
    use: "Supporting text",
    className: "font-sans text-body font-normal",
  },
  {
    style: "Small",
    font: "Inter",
    size: "12 / 16",
    weight: "Regular",
    use: "Captions, meta",
    className: "font-sans text-small font-normal",
  },
];

const spacingScale = [
  { px: 4, rem: "0.25rem" },
  { px: 8, rem: "0.5rem" },
  { px: 12, rem: "0.75rem" },
  { px: 16, rem: "1rem" },
  { px: 24, rem: "1.5rem" },
  { px: 32, rem: "2rem" },
  { px: 40, rem: "2.5rem" },
  { px: 48, rem: "3rem" },
  { px: 64, rem: "4rem" },
];

const radiusScale = [
  { label: "4px", token: "(xs)", className: "rounded-[4px]" },
  { label: "8px", token: "(sm)", className: "rounded-[8px]" },
  { label: "12px", token: "(md)", className: "rounded-[12px]" },
  { label: "16px", token: "(lg)", className: "rounded-[16px]" },
  { label: "24px", token: "(xl)", className: "rounded-[24px]" },
  { label: "Full", token: "(circle)", className: "rounded-full" },
];

const shadows = [
  {
    name: "Sm",
    value: "0 1px 2px 0 rgba(15, 23, 42, 0.05)",
    className: "shadow-sm",
  },
  {
    name: "Md",
    value: "0 4px 12px -2px rgba(15, 23, 42, 0.08)",
    className: "shadow-md",
  },
  {
    name: "Lg",
    value: "0 12px 24px -4px rgba(15, 23, 42, 0.10)",
    className: "shadow-lg",
  },
  {
    name: "Xl",
    value: "0 20px 40px -8px rgba(15, 23, 42, 0.12)",
    className: "shadow-xl",
  },
];

function SectionCard({
  number,
  title,
  children,
  className = "",
}: {
  number: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[16px] border border-neutral-200/80 bg-white p-6 md:p-7 shadow-sm ${className}`}
    >
      <div className="mb-5 flex items-center gap-2.5">
        <span className="text-small font-semibold tabular-nums text-primary-500">
          {number}
        </span>
        <h2 className="text-small font-semibold uppercase tracking-widest text-neutral-900">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-surface-canvas px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px] space-y-5">
        {/* Top Row: Intro + 01 Colors */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[16px] border border-neutral-200/80 bg-white p-6 md:p-8 shadow-sm lg:col-span-4">
            <div>
              <VertexLogo />
              <h1 className="mt-7 text-display-1 text-neutral-900">
                Design System
              </h1>
              <p className="mt-4 text-body-large text-neutral-500">
                A unified design language for Vertex learning platform. Clean,
                modern and focused on clarity, consistency and intuitive
                learning experiences.
              </p>
            </div>
            <p className="mt-10 text-small font-medium uppercase tracking-widest text-neutral-500">
              VERSION 1.0 · MAY 2025
            </p>
          </div>

          <SectionCard number="01" title="Colors" className="lg:col-span-8">
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-body font-semibold text-neutral-900">
                  Primary
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {primaryColors.map((c) => (
                    <div key={c.name} className="space-y-2">
                      <div className={`h-16 w-full rounded-[10px] ${c.bg}`} />
                      <div>
                        <p className="text-small font-medium text-neutral-900">
                          {c.name}
                        </p>
                        <p className="text-small text-neutral-500">{c.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-body font-semibold text-neutral-900">
                  Neutral
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-8">
                  {neutralColors.map((c) => (
                    <div key={c.name} className="space-y-2">
                      <div
                        className={`h-12 w-full rounded-[8px] ${c.bg} ${c.border}`}
                      />
                      <div>
                        <p className="text-small font-medium text-neutral-900">
                          {c.name}
                        </p>
                        <p className="text-small text-neutral-500">{c.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Row 2: 02 Typography + 03 Type Scale */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SectionCard number="02" title="Typography" className="lg:col-span-5">
            <div className="space-y-8 pt-2">
              <div className="flex items-center gap-6">
                <span className="font-serif text-[56px] font-bold leading-none text-neutral-900">
                  Ag
                </span>
                <div>
                  <p className="text-heading-2 text-neutral-900">
                    Playfair Display
                  </p>
                  <p className="mt-1 text-body text-neutral-500">
                    Elegant <span className="text-primary-500">•</span>{" "}
                    Readable <span className="text-primary-500">•</span>{" "}
                    Timeless
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="font-sans text-[56px] font-semibold leading-none text-neutral-900">
                  Ag
                </span>
                <div>
                  <p className="text-heading-2 text-neutral-900">Inter</p>
                  <p className="mt-1 text-body text-neutral-500">
                    Clean <span className="text-primary-500">•</span> Modern{" "}
                    <span className="text-primary-500">•</span> Highly legible
                  </p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard number="03" title="Type Scale" className="lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left">
                <thead>
                  <tr className="border-b border-neutral-100 text-small font-medium text-neutral-500">
                    <th className="pb-2.5 pr-4">Style</th>
                    <th className="pb-2.5 pr-4">Font</th>
                    <th className="pb-2.5 pr-4">Size / Line Height</th>
                    <th className="pb-2.5 pr-4">Weight</th>
                    <th className="pb-2.5">Use</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100/80">
                  {typeScale.map((row) => (
                    <tr key={row.style}>
                      <td className={`py-2 pr-4 text-neutral-900 ${row.className}`}>
                        {row.style}
                      </td>
                      <td className="py-2 pr-4 text-small text-neutral-500">
                        {row.font}
                      </td>
                      <td className="py-2 pr-4 text-small tabular-nums text-neutral-500">
                        {row.size}
                      </td>
                      <td className="py-2 pr-4 text-small text-neutral-500">
                        {row.weight}
                      </td>
                      <td className="py-2 text-small text-neutral-500">
                        {row.use}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        {/* Row 3: 04 Spacing System + 05 Radius & Shadows */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SectionCard
            number="04"
            title="Spacing System"
            className="lg:col-span-6"
          >
            <p className="mb-6 text-body font-medium text-neutral-900">
              Base unit: 4px
            </p>
            <div className="flex flex-wrap items-end gap-4 sm:gap-5">
              {spacingScale.map((s) => (
                <div
                  key={s.px}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <div
                    className="rounded-[4px] bg-primary-200/80"
                    style={{ width: `${s.px}px`, height: `${s.px}px` }}
                  />
                  <div>
                    <p className="text-small font-medium tabular-nums text-neutral-900">
                      {s.px}
                    </p>
                    <p className="text-[11px] tabular-nums text-neutral-500">
                      ({s.rem})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            number="05"
            title="Radius & Shadows"
            className="lg:col-span-6"
          >
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-body font-semibold text-neutral-900">
                  Radius
                </h3>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {radiusScale.map((r) => (
                    <div
                      key={r.label}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div
                        className={`h-12 w-12 border border-neutral-200 bg-neutral-50 ${r.className}`}
                      />
                      <div>
                        <p className="text-small font-medium text-neutral-900">
                          {r.label}
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          {r.token}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-body font-semibold text-neutral-900">
                  Shadows
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {shadows.map((sh) => (
                    <div
                      key={sh.name}
                      className={`rounded-[12px] border border-neutral-100 bg-white p-3 ${sh.className}`}
                    >
                      <p className="text-body font-semibold text-neutral-900">
                        {sh.name}
                      </p>
                      <p className="mt-1 text-[10px] leading-relaxed text-neutral-500">
                        {sh.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Row 4: 06 Icons + 07 Buttons + 08 Inputs */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SectionCard number="06" title="Icons" className="lg:col-span-4">
            <div className="space-y-5">
              <div>
                <p className="mb-3 text-small font-medium text-neutral-700">
                  Outline Style
                </p>
                <div className="flex flex-wrap items-center gap-4 text-neutral-700">
                  <BellIcon variant="outline" />
                  <SearchIcon variant="outline" />
                  <PlayCircleIcon variant="outline" />
                  <DocumentIcon variant="outline" />
                  <BookmarkIcon variant="outline" />
                  <LevelBarsIcon variant="outline" />
                  <ClockIcon variant="outline" />
                  <UserIcon variant="outline" />
                  <ChevronRightIcon />
                </div>
              </div>

              <div>
                <p className="mb-3 text-small font-medium text-neutral-700">
                  Filled Style
                </p>
                <div className="flex flex-wrap items-center gap-4 text-neutral-900">
                  <BellIcon variant="filled" />
                  <SearchIcon variant="filled" />
                  <PlayCircleIcon variant="filled" />
                  <DocumentIcon variant="filled" />
                  <BookmarkIcon variant="filled" />
                  <LevelBarsIcon variant="filled" />
                  <ClockIcon variant="filled" />
                  <UserIcon variant="filled" />
                  <ChevronRightIcon />
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-4">
                <p className="mb-2 text-small font-semibold text-neutral-900">
                  Icon Specs
                </p>
                <ul className="space-y-1 text-small text-neutral-500">
                  <li>• 24x24px grid</li>
                  <li>• 2px stroke width (outline)</li>
                  <li>• Rounded line caps</li>
                  <li>• Consistent optical balance</li>
                </ul>
              </div>
            </div>
          </SectionCard>

          <SectionCard number="07" title="Buttons" className="lg:col-span-5">
            <div className="overflow-x-auto">
              <div className="min-w-[420px] space-y-3">
                <div className="grid grid-cols-5 items-center gap-2 text-small font-medium text-neutral-500">
                  <span />
                  <span>Primary</span>
                  <span>Secondary</span>
                  <span>Tertiary</span>
                  <span>Text</span>
                </div>

                <div className="grid grid-cols-5 items-center gap-2">
                  <span className="text-small text-neutral-500">Default</span>
                  <Button variant="primary" size="md" className="h-9 text-small">
                    Get Started
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    className="h-9 text-small"
                  >
                    Explore Courses
                  </Button>
                  <Button
                    variant="tertiary"
                    size="md"
                    className="h-9 text-small"
                    trailingIcon={<ExternalLinkIcon className="h-3.5 w-3.5" />}
                  >
                    View Lesson
                  </Button>
                  <Button
                    variant="text"
                    size="md"
                    className="h-9 text-small"
                    trailingIcon={<PlayCircleIcon className="h-4 w-4" />}
                  >
                    Watch Video
                  </Button>
                </div>

                <div className="grid grid-cols-5 items-center gap-2">
                  <span className="text-small text-neutral-500">Hover</span>
                  <Button
                    variant="primary"
                    size="md"
                    className="h-9 bg-primary-600 text-small"
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    className="h-9 bg-primary-100/60 text-small"
                  >
                    Explore Courses
                  </Button>
                  <Button
                    variant="tertiary"
                    size="md"
                    className="h-9 bg-neutral-50 text-small"
                    trailingIcon={<ExternalLinkIcon className="h-3.5 w-3.5" />}
                  >
                    View Lesson
                  </Button>
                  <Button
                    variant="text"
                    size="md"
                    className="h-9 text-primary-600 text-small"
                    trailingIcon={<PlayCircleIcon className="h-4 w-4" />}
                  >
                    Watch Video
                  </Button>
                </div>

                <div className="grid grid-cols-5 items-center gap-2">
                  <span className="text-small text-neutral-500">Disabled</span>
                  <Button
                    variant="primary"
                    size="md"
                    disabled
                    className="h-9 text-small"
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    disabled
                    className="h-9 text-small"
                  >
                    Explore Courses
                  </Button>
                  <Button
                    variant="tertiary"
                    size="md"
                    disabled
                    className="h-9 text-small"
                    trailingIcon={<ExternalLinkIcon className="h-3.5 w-3.5" />}
                  >
                    View Lesson
                  </Button>
                  <Button
                    variant="text"
                    size="md"
                    disabled
                    className="h-9 text-small"
                    trailingIcon={<PlayCircleIcon className="h-4 w-4" />}
                  >
                    Watch Video
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-neutral-100 pt-4">
              <p className="mb-2 text-small font-semibold text-neutral-900">
                Button Specs
              </p>
              <ul className="space-y-1 text-small text-neutral-500">
                <li>• Height: 44px (default)</li>
                <li>• Padding: 0 16px (lg), 0 12px (md)</li>
                <li>• Radius: 12px</li>
                <li>• Font: Inter Medium (14–16px)</li>
              </ul>
            </div>
          </SectionCard>

          <SectionCard number="08" title="Inputs" className="lg:col-span-3">
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-small font-medium text-neutral-700">
                  Search / Text Input
                </p>
                <SearchInput placeholder="Search anything..." />
              </div>

              <div>
                <p className="mb-2 text-small font-medium text-neutral-700">
                  Select
                </p>
                <SelectInput
                  defaultValue="relevant"
                  options={[
                    { value: "relevant", label: "Most Relevant" },
                    { value: "newest", label: "Newest" },
                    { value: "popular", label: "Most Popular" },
                  ]}
                />
              </div>

              <div className="border-t border-neutral-100 pt-4">
                <p className="mb-2 text-small font-semibold text-neutral-900">
                  Field Specs
                </p>
                <ul className="space-y-1 text-small text-neutral-500">
                  <li>• Height: 44px</li>
                  <li>• Radius: 12px</li>
                  <li>• Border: 1px solid #E2E8F0</li>
                  <li>• Padding: 0 16px</li>
                  <li>• Focus: Border color #FB923C</li>
                </ul>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Row 5: 09 Badges / Tags + 10 Status / Indicators + 11 Progress Bar */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SectionCard
            number="09"
            title="Badges / Tags"
            className="lg:col-span-4"
          >
            <div className="flex flex-wrap items-center gap-6">
              <div className="space-y-2">
                <p className="text-small text-neutral-500">Video</p>
                <Badge variant="video">VIDEO</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-small text-neutral-500">Lesson</p>
                <Badge variant="lesson">LESSON</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-small text-neutral-500">Popular</p>
                <Badge variant="popular">POPULAR</Badge>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            number="10"
            title="Status / Indicators"
            className="lg:col-span-4"
          >
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <StatusIndicator status="in-progress" />
              <StatusIndicator status="completed" />
              <StatusIndicator status="now-playing" />
              <StatusIndicator status="locked" />
            </div>
          </SectionCard>

          <SectionCard
            number="11"
            title="Progress Bar"
            className="lg:col-span-4"
          >
            <div className="pt-3">
              <ProgressBar value={35} />
            </div>
          </SectionCard>
        </div>

        {/* Row 6: 12 Cards */}
        <SectionCard number="12" title="Cards">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="space-y-2">
              <p className="text-small text-neutral-500">Course Card</p>
              <CourseCard
                title="Next.js for Production"
                description="Build scalable, high-performance web applications with Next.js."
                level="Intermediate"
                duration="18h 24m"
                modulesCount={12}
                icon="N"
              />
            </div>

            <div className="space-y-2">
              <p className="text-small text-neutral-500">Lesson Card (Video)</p>
              <LessonVideoCard
                title="Data Fetching in Server Components"
                description="Learn how to fetch data on the server using async/await and Next.js best practices."
                lessonLabel="Lesson 5.1"
                timestamp="12:45"
              />
            </div>

            <div className="space-y-2">
              <p className="text-small text-neutral-500">
                Lesson Card (Lesson)
              </p>
              <LessonCard
                title="Data Fetching & Caching"
                description="Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance."
                moduleLabel="Module 5"
              />
            </div>

            <div className="space-y-2">
              <p className="text-small text-neutral-500">Resource Card</p>
              <ResourceCard
                title="Caching and Revalidation Guide"
                description="Deep dive into Next.js caching strategies."
                meta="PDF · 1.2 MB"
              />
            </div>
          </div>
        </SectionCard>

        {/* Row 7: 13 Navigation */}
        <SectionCard number="13" title="Navigation">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <TopNav />
            </div>

            <div className="lg:col-span-5">
              <p className="mb-2 text-small text-neutral-500">Breadcrumbs</p>
              <Breadcrumbs
                items={[
                  { label: "All Courses", href: "/" },
                  { label: "Next.js for Production", href: "/" },
                  { label: "Data Fetching & Caching" },
                ]}
              />
            </div>

            <div className="lg:col-span-3">
              <p className="mb-2 text-small text-neutral-500">Pagination</p>
              <Pagination currentPage={1} totalPages={8} />
            </div>
          </div>
        </SectionCard>

        {/* Row 8: 14 Principles */}
        <SectionCard number="14" title="Principles">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="text-body font-semibold text-neutral-900">
                  Clarity First
                </h3>
                <p className="mt-1 text-small text-neutral-500">
                  Every element should communicate clearly.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="6" height="6" rx="1" />
                  <rect x="14" y="4" width="6" height="6" rx="1" />
                  <rect x="4" y="14" width="6" height="6" rx="1" />
                  <rect x="14" y="14" width="6" height="6" rx="1" />
                </svg>
              </div>
              <div>
                <h3 className="text-body font-semibold text-neutral-900">
                  Consistency
                </h3>
                <p className="mt-1 text-small text-neutral-500">
                  Use components and patterns consistently across the platform.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div>
                <h3 className="text-body font-semibold text-neutral-900">
                  Focus &amp; Calm
                </h3>
                <p className="mt-1 text-small text-neutral-500">
                  Remove noise and help learners focus on what matters.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="6" r="2" />
                  <path d="M5 10h14M12 10v5m0 0-3 5m3-5 3 5" />
                </svg>
              </div>
              <div>
                <h3 className="text-body font-semibold text-neutral-900">
                  Accessible
                </h3>
                <p className="mt-1 text-small text-neutral-500">
                  Design with accessibility and inclusivity in mind.
                </p>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
