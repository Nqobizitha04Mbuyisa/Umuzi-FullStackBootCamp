import BrewCard from './BrewCard';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from './EmptyState';

const BrewList = ({ brews, loading, error, onEdit, onDelete, onRetry }) => {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        data-testid="brew-list-loading"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <LoadingSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="card p-8 text-center"
        data-testid="brew-list-error"
      >
        <p className="text-danger font-medium">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="btn-secondary mt-4"
          data-testid="brew-list-retry"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!brews || brews.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      data-testid="brew-list"
    >
      {brews.map((brew) => (
        <BrewCard
          key={brew.id}
          brew={brew}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default BrewList;
