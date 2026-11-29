import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "./badge";
import {
  ClockIcon,
  DocumentIcon,
  ExternalLinkIcon,
  LevelBarsIcon,
  ModulesIcon,
  PlayCircleIcon,
} from "./icons";

export interface CourseCardProps {
  title: string;
  description: string;
  level: string;
  duration: string;
  modulesCount: number | string;
  icon?: ReactNode;
  href?: string;
  className?: string;
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  modulesCount,
  icon,
  href,
  className = "",
}: CourseCardProps) {
  const content = (
    <div
      className={`flex h-full flex-col justify-between rounded-[16px] border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-neutral-900 font-sans text-lg font-bold text-white">
          {icon ?? title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold leading-snug text-neutral-900">
            {title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-body text-neutral-500">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-100 pt-3.5 text-small text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <LevelBarsIcon className="h-3.5 w-3.5 text-neutral-400" />
          {level}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="h-3.5 w-3.5 text-neutral-400" />
          {duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ModulesIcon className="h-3.5 w-3.5 text-neutral-400" />
          {typeof modulesCount === "number"
            ? `${modulesCount} modules`
            : modulesCount}
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    );
  }
  return content;
}

export interface LessonVideoCardProps {
  title: string;
  description: string;
  lessonLabel: string;
  timestamp: string;
  href?: string;
  className?: string;
}

export function LessonVideoCard({
  title,
  description,
  lessonLabel,
  timestamp,
  href,
  className = "",
}: LessonVideoCardProps) {
  const action = (
    <span className="inline-flex items-center gap-1.5 text-small font-medium text-primary-500 hover:text-primary-600">
      <PlayCircleIcon className="h-4 w-4" />
      Watch from {timestamp}
    </span>
  );

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-[16px] border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      <div>
        <Badge variant="video">VIDEO</Badge>
        <h3 className="mt-3 text-[16px] font-semibold leading-snug text-neutral-900">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-body text-neutral-500">
          {description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-3.5 text-small text-neutral-500">
        <span>
          {lessonLabel} · {timestamp}
        </span>
        {href ? <Link href={href}>{action}</Link> : action}
      </div>
    </div>
  );
}

export interface LessonCardProps {
  title: string;
  description: string;
  moduleLabel: string;
  href?: string;
  className?: string;
}

export function LessonCard({
  title,
  description,
  moduleLabel,
  href,
  className = "",
}: LessonCardProps) {
  const action = (
    <span className="inline-flex items-center gap-1.5 text-small font-medium text-primary-500 hover:text-primary-600">
      View lesson
      <ExternalLinkIcon className="h-3.5 w-3.5" />
    </span>
  );

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-[16px] border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      <div>
        <Badge variant="lesson">LESSON</Badge>
        <h3 className="mt-3 text-[16px] font-semibold leading-snug text-neutral-900">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-body text-neutral-500">
          {description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-3.5 text-small text-neutral-500">
        <span>{moduleLabel}</span>
        {href ? <Link href={href}>{action}</Link> : action}
      </div>
    </div>
  );
}

export interface ResourceCardProps {
  title: string;
  description: string;
  meta: string;
  href?: string;
  className?: string;
}

export function ResourceCard({
  title,
  description,
  meta,
  href,
  className = "",
}: ResourceCardProps) {
  const card = (
    <div
      className={`flex h-full flex-col justify-between rounded-[16px] border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-neutral-100 text-neutral-700">
          <DocumentIcon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold leading-snug text-neutral-900">
            {title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-body text-neutral-500">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3.5 text-small text-neutral-500">
        <span>{meta}</span>
        <ExternalLinkIcon className="h-4 w-4 text-primary-500" />
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        {card}
      </a>
    );
  }
  return card;
}
