"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

type Props = { states: string[] };

export function CollegeFilters({ states }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") ?? "");
  const debounced = useDebounce(search, 300);

  const update = useCallback((k: string, v: string) => {
    const q = new URLSearchParams(params.toString());
    if (v) q.set(k, v); else q.delete(k);
    q.set("page", "1");
    router.push(`${pathname}?${q.toString()}`);
  }, [params, pathname, router]);

  useEffect(() => { update("search", debounced); }, [debounced, update]);

  return (
    <aside className="sticky top-20 rounded-2xl border border-border bg-white p-4 shadow-card">
      <h3 className="mb-3 font-heading text-lg font-bold">Filters</h3>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search colleges" className="search-glow h-11 w-full rounded-xl border border-border px-3 outline-none" />
      <div className="mt-3 space-y-3">
        <select defaultValue={params.get("state") ?? ""} onChange={(e) => update("state", e.target.value)} className="h-11 w-full rounded-xl border border-border px-3">
          <option value="">All States</option>
          {states.map((state) => <option key={state} value={state}>{state}</option>)}
        </select>
        <select defaultValue={params.get("sortBy") ?? ""} onChange={(e) => update("sortBy", e.target.value)} className="h-11 w-full rounded-xl border border-border px-3">
          <option value="">Relevance</option>
          <option value="rating">Rating ?</option>
          <option value="fees_asc">Fees ?</option>
          <option value="fees_desc">Fees ?</option>
          <option value="placement">Placement % ?</option>
        </select>
        <select defaultValue={params.get("minRating") ?? ""} onChange={(e) => update("minRating", e.target.value)} className="h-11 w-full rounded-xl border border-border px-3">
          <option value="">Any Rating</option>
          <option value="3">3+</option>
          <option value="3.5">3.5+</option>
          <option value="4">4+</option>
          <option value="4.5">4.5+</option>
        </select>
      </div>
    </aside>
  );
}
