export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
      <div className="shimmer-bg h-44 rounded-xl" />
      <div className="mt-4 shimmer-bg h-5 w-2/3 rounded" />
      <div className="mt-2 shimmer-bg h-4 w-1/2 rounded" />
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="shimmer-bg h-10 rounded" />
        <div className="shimmer-bg h-10 rounded" />
        <div className="shimmer-bg h-10 rounded" />
      </div>
    </div>
  );
}
