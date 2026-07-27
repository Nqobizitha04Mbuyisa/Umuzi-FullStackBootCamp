import { Link } from 'react-router-dom';
import { Coffee, Plus } from 'lucide-react';

const EmptyState = ({
  title = 'No brews yet',
  description = 'Log your first pour and start building a repeatable coffee ritual.',
  ctaLabel = 'Log a brew',
  ctaTo = '/new',
}) => (
  <div
    className="card flex flex-col items-center justify-center px-6 py-14 text-center animate-fade-up"
    data-testid="empty-state"
  >
    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-espresso text-caramel shadow-soft">
      <Coffee size={26} />
    </div>
    <h3 className="mt-5 font-display text-2xl font-semibold text-espresso">
      {title}
    </h3>
    <p className="mt-2 max-w-md text-espresso/70">{description}</p>
    <Link
      to={ctaTo}
      className="btn-primary mt-6"
      data-testid="empty-state-cta"
    >
      <Plus size={16} />
      {ctaLabel}
    </Link>
  </div>
);

export default EmptyState;
