"use client";

import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";
import { VertexLogo } from "./logo";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface TopNavProps {
  items?: NavItem[];
  className?: string;
}

export function TopNav({
  items = [
    { label: "Courses", href: "/", active: true },
    { label: "My Learning", href: "/my-learning", active: false },
  ],
  className = "",
}: TopNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={`flex flex-wrap items-center justify-between gap-4 ${className}`}
    >
      <div className="flex items-center gap-8">
        <Link href="/" className="inline-flex items-center">
          <VertexLogo markClassName="h-6 w-6" />
        </Link>
        <div className="flex items-center gap-6">
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={`text-body font-medium transition-colors ${
                item.active
                  ? "text-primary-500"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-body text-neutral-500">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRightIcon className="h-3.5 w-3.5 text-neutral-300" />
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-neutral-900"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "font-medium text-neutral-900" : ""}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}: PaginationProps) {
  const pages: Array<number | "ellipsis"> =
    totalPages <= 5
      ? Array.from({ length: totalPages }, (_, i) => i + 1)
      : [1, 2, 3, "ellipsis", totalPages];

  return (
    <nav
      aria-label="Pagination"
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-neutral-500 transition-colors hover:bg-neutral-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronLeftIcon className="h-4 w-4" />
      </button>

      {pages.map((page, index) => {
        if (page === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="inline-flex h-8 w-8 items-center justify-center text-body text-neutral-500"
            >
              …
            </span>
          );
        }

        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange?.(page)}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-body font-medium transition-colors cursor-pointer ${
              isActive
                ? "border border-primary-300 bg-primary-100 text-primary-600"
                : "text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-neutral-500 transition-colors hover:bg-neutral-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronRightIcon className="h-4 w-4" />
      </button>
    </nav>
  );
}
