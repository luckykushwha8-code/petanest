export default function Loading() {
  return (
    <div className="min-h-screen bg-petal px-4 py-16">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-10 w-48 rounded-full bg-blush" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-blush/60">
              <div className="aspect-[6/5] bg-blush/70" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 rounded bg-blush" />
                <div className="h-4 w-full rounded bg-blush/60" />
                <div className="h-10 w-full rounded-full bg-blush" />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/50">Gathering fresh blooms…</p>
      </div>
    </div>
  );
}
