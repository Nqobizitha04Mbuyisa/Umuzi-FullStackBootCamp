import { Link } from 'react-router-dom';
import { AlertOctagon } from 'lucide-react';

const ErrorPage = ({ message = 'Something went wrong.', onRetry }) => (
  <div
    className="card mx-auto mt-10 max-w-lg p-10 text-center animate-fade-up"
    data-testid="error-page"
  >
    <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-danger/10 text-danger">
      <AlertOctagon size={26} />
    </div>
    <h1 className="mt-6 font-display text-2xl font-semibold text-espresso">
      Unexpected error
    </h1>
    <p className="mt-2 text-espresso/70">{message}</p>
    <div className="mt-6 flex justify-center gap-2">
      {onRetry && (
        <button
          type="button"
          className="btn-secondary"
          onClick={onRetry}
          data-testid="error-page-retry"
        >
          Try again
        </button>
      )}
      <Link to="/" className="btn-primary" data-testid="error-page-home">
        Back home
      </Link>
    </div>
  </div>
);

export default ErrorPage;
