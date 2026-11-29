"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "@/components/ui/icons";

export function HeroSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative mx-auto w-full max-w-[680px]"
      role="search"
      aria-label="Search courses and lessons"
    >
      <div className="relative flex items-center">
        <SearchIcon className="pointer-events-none absolute left-5 h-[18px] w-[18px] text-neutral-500" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything about your learning..."
          aria-label="Ask anything about your learning"
          className="h-14 w-full rounded-[14px] border border-neutral-200/90 bg-white pl-12 pr-16 text-[15px] text-neutral-900 placeholder:text-neutral-500 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.06)] transition-colors focus:border-primary-400 focus:outline-none"
        />
        <kbd className="pointer-events-none absolute right-4 inline-flex items-center rounded-[6px] border border-neutral-200 bg-neutral-50 px-2 py-1 font-sans text-[12px] font-medium text-neutral-500">
          ⌘ K
        </kbd>
      </div>
    </form>
  );
}
