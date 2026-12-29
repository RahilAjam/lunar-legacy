"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type Filter = "All" | "Public" | "Private";
type Entry = { id: string; text: string; private: boolean; row: ReactNode };

const filters: Filter[] = ["All", "Public", "Private"];

export default function ArchiveFilters({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = entries.filter((entry) => terms.every((term) => entry.text.includes(term)));
  const groups = [
    { label: "Public", entries: matches.filter((entry) => !entry.private) },
    { label: "Private", entries: matches.filter((entry) => entry.private) },
  ].filter((group) => filter === "All" || filter === group.label);
  const count = groups.reduce((total, group) => total + group.entries.length, 0);

  return (
    <>
      <div className="archive-controls">
        <div className="archive-search" role="search">
          <Search size={17} aria-hidden="true" />
          <input
            ref={search}
            type="search"
            aria-label="Search repositories"
            placeholder="Search repositories"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => {
              setQuery("");
              search.current?.focus();
            }}>
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="archive-filters" role="group" aria-label="Repository visibility">
          {filters.map((option) => (
            <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {filter === option && (
                <motion.span
                  className="archive-filter-pill"
                  layoutId={reduceMotion ? undefined : "archive-filter-pill"}
                  transition={{ type: "spring", stiffness: 430, damping: 36 }}
                />
              )}
              <span>{option}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="mono mt-4 text-muted" role="status">{count} {count === 1 ? "repository" : "repositories"}</p>
      {count === 0 && <p className="lede py-12">No repositories match this search.</p>}
      {groups.map((group) => group.entries.length > 0 && (
        <section key={group.label} className="mt-14" aria-label={`${group.label} repositories`}>
          <h3 className="label mb-5">{group.label}</h3>
          {group.entries.map((entry) => <div key={entry.id}>{entry.row}</div>)}
        </section>
      ))}
    </>
  );
}
