import { SearchX } from "lucide-react";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center">
      <SearchX className="mx-auto h-10 w-10 text-text-muted" />
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-text-muted">{description}</p>
    </div>
  );
}
