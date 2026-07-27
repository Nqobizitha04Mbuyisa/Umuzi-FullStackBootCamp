const LoadingSkeleton = () => (
  <div className="card p-5" data-testid="loading-skeleton">
    <div className="flex items-start justify-between gap-3">
      <div className="w-full">
        <div className="skeleton h-4 w-16" />
        <div className="skeleton mt-3 h-6 w-3/4" />
        <div className="skeleton mt-2 h-3 w-24" />
      </div>
      <div className="skeleton h-4 w-24" />
    </div>
    <div className="mt-4 grid grid-cols-3 gap-2">
      <div className="skeleton h-14" />
      <div className="skeleton h-14" />
      <div className="skeleton h-14" />
    </div>
    <div className="skeleton mt-3 h-3 w-2/3" />
    <div className="skeleton mt-2 h-3 w-1/2" />
    <div className="mt-5 flex justify-end gap-2 border-t border-latte/40 pt-4">
      <div className="skeleton h-8 w-20" />
      <div className="skeleton h-8 w-20" />
    </div>
  </div>
);

export default LoadingSkeleton;
