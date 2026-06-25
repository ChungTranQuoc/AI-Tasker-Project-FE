function AIServiceDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="h-5 w-28 animate-pulse rounded bg-muted" />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="h-64 animate-pulse rounded-2xl bg-muted" />
        <div className="space-y-4">
          <div className="h-6 w-2/3 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

export default AIServiceDetailSkeleton;
