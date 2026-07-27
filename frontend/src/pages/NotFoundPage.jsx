import { Link } from 'react-router-dom';
import { Coffee } from 'lucide-react';

const NotFoundPage = () => (
  <div
    className="card mx-auto mt-10 max-w-lg p-10 text-center animate-fade-up"
    data-testid="not-found-page"
  >
    <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-espresso text-caramel shadow-soft">
      <Coffee size={26} />
    </div>
    <p className="mt-6 text-xs uppercase tracking-[0.25em] text-caramel font-semibold">
      Error 404
    </p>
    <h1 className="mt-2 font-display text-3xl font-semibold text-espresso">
      This cup went cold.
    </h1>
    <p className="mt-2 text-espresso/70">
      We couldn’t find the page you were looking for. It might have been moved
      or never existed.
    </p>
    <Link to="/" className="btn-primary mt-6" data-testid="not-found-home">
      Back to brews
    </Link>
  </div>
);

export default NotFoundPage;
