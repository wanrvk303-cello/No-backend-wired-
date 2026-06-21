export function FlightCardSkeleton() {
  return (
    <div className="glass-raised rounded-xl p-5 animate-pulse">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container" />
          <div className="space-y-2">
            <div className="h-4 w-24 bg-surface-container rounded" />
            <div className="h-3 w-16 bg-surface-container rounded" />
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-center space-y-1">
            <div className="h-6 w-16 bg-surface-container rounded" />
            <div className="h-3 w-10 bg-surface-container rounded" />
          </div>
          <div className="flex-1 min-w-[120px] space-y-1">
            <div className="h-3 w-12 bg-surface-container rounded mx-auto" />
            <div className="h-1 w-full bg-surface-container rounded" />
            <div className="h-3 w-16 bg-surface-container rounded mx-auto" />
          </div>
          <div className="text-center space-y-1">
            <div className="h-6 w-16 bg-surface-container rounded" />
            <div className="h-3 w-10 bg-surface-container rounded" />
          </div>
        </div>

        <div className="flex items-center gap-4 md:flex-col md:items-end">
          <div className="space-y-1">
            <div className="h-6 w-20 bg-surface-container rounded" />
            <div className="h-3 w-16 bg-surface-container rounded" />
          </div>
          <div className="h-9 w-16 bg-primary-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function DestinationCardSkeleton() {
  return (
    <div className="glass-raised rounded-xl overflow-hidden animate-pulse">
      <div className="h-48 md:h-56 bg-surface-container" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-32 bg-surface-container rounded" />
        <div className="h-4 w-full bg-surface-container rounded" />
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-surface-container rounded" />
          <div className="h-6 w-20 bg-surface-container rounded" />
        </div>
      </div>
    </div>
  );
}

export function TripCardSkeleton() {
  return (
    <div className="glass-raised rounded-xl overflow-hidden animate-pulse">
      <div className="h-40 bg-surface-container" />
      <div className="p-5 space-y-4">
        <div className="flex justify-between">
          <div className="space-y-2">
            <div className="h-4 w-24 bg-surface-container rounded" />
            <div className="h-3 w-20 bg-surface-container rounded" />
          </div>
          <div className="space-y-2 text-right">
            <div className="h-3 w-16 bg-surface-container rounded" />
            <div className="h-4 w-12 bg-surface-container rounded" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-8 w-12 bg-surface-container rounded" />
          <div className="flex-1 h-1 bg-surface-container rounded" />
          <div className="h-8 w-12 bg-surface-container rounded" />
        </div>
      </div>
    </div>
  );
}
