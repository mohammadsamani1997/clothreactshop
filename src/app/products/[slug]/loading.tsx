export default function LoadingProductDetails() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-2xl bg-zinc-200" />
        <div className="space-y-3">
          <div className="h-10 w-2/3 animate-pulse rounded bg-zinc-200" />
          <div className="h-6 w-1/3 animate-pulse rounded bg-zinc-200" />
          <div className="h-24 w-full animate-pulse rounded bg-zinc-200" />
          <div className="h-11 w-40 animate-pulse rounded bg-zinc-200" />
        </div>
      </div>
    </main>
  );
}
