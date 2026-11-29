import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";
import { ChevronDownIcon, SearchIcon } from "./icons";

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  shortcutHint?: string;
}

export function SearchInput({
  shortcutHint = "⌘ K",
  className = "",
  placeholder = "Search anything...",
  ...props
}: SearchInputProps) {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-neutral-500" />
      <input
        type="search"
        placeholder={placeholder}
        className="h-11 w-full rounded-[12px] border border-neutral-200 bg-white pl-10 pr-14 text-body text-neutral-900 placeholder:text-neutral-500 transition-colors focus:border-primary-400 focus:outline-none"
        {...props}
      />
      {shortcutHint ? (
        <kbd className="pointer-events-none absolute right-3 inline-flex items-center rounded-[6px] border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-sans text-[11px] font-medium text-neutral-500">
          {shortcutHint}
        </kbd>
      ) : null}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectInputProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
}

export function SelectInput({
  options,
  className = "",
  ...props
}: SelectInputProps) {
  return (
    <div className={`relative inline-flex items-center w-full ${className}`}>
      <select
        className="h-11 w-full appearance-none rounded-[12px] border border-neutral-200 bg-white pl-4 pr-10 text-body font-medium text-neutral-900 transition-colors focus:border-primary-400 focus:outline-none cursor-pointer"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-3.5 h-4 w-4 text-neutral-500" />
    </div>
  );
}
