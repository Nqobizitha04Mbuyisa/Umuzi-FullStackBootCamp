import { Pencil, Trash2, Clock, Scale, Droplets } from 'lucide-react';
import StarRating from './StarRating';
import { formatBrewTime, formatDate, ratio } from '../utils/brewHelpers';

const BrewCard = ({ brew, onEdit, onDelete }) => {
  return (
    <article
      className="card p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-soft animate-fade-up"
      data-testid={`brew-card-${brew.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-espresso/5 px-2.5 py-1 text-xs font-medium text-espresso">
            {brew.brewMethod}
          </span>
          <h3
            className="mt-2 font-display text-xl font-semibold text-espresso line-clamp-1"
            data-testid={`brew-card-name-${brew.id}`}
          >
            {brew.coffeeName}
          </h3>
          <p className="text-xs text-espresso/60 mt-0.5">
            {formatDate(brew.createdAt)}
          </p>
        </div>
        <StarRating value={brew.rating} />
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg bg-cream/60 p-2.5 border border-latte/40">
          <dt className="flex items-center gap-1 text-espresso/60">
            <Scale size={12} /> Coffee
          </dt>
          <dd className="mt-0.5 font-semibold text-espresso">
            {brew.coffeeGrams} g
          </dd>
        </div>
        <div className="rounded-lg bg-cream/60 p-2.5 border border-latte/40">
          <dt className="flex items-center gap-1 text-espresso/60">
            <Droplets size={12} /> Water
          </dt>
          <dd className="mt-0.5 font-semibold text-espresso">
            {brew.waterMl} ml
          </dd>
        </div>
        <div className="rounded-lg bg-cream/60 p-2.5 border border-latte/40">
          <dt className="flex items-center gap-1 text-espresso/60">
            <Clock size={12} /> Time
          </dt>
          <dd className="mt-0.5 font-semibold text-espresso">
            {formatBrewTime(brew.brewTime)}
          </dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-espresso/70">
        <span>
          <span className="text-espresso/50">Grind:</span> {brew.grindSize}
        </span>
        <span>
          <span className="text-espresso/50">Ratio:</span>{' '}
          {ratio(brew.coffeeGrams, brew.waterMl)}
        </span>
      </div>

      {brew.notes && (
        <p className="mt-3 text-sm text-espresso/80 line-clamp-3">
          {brew.notes}
        </p>
      )}

      <div className="mt-5 flex items-center justify-end gap-2 border-t border-latte/50 pt-4">
        <button
          type="button"
          onClick={() => onEdit(brew)}
          className="btn-secondary text-sm px-3.5 py-2"
          data-testid={`edit-brew-${brew.id}`}
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(brew)}
          className="btn-danger text-sm px-3.5 py-2"
          data-testid={`delete-brew-${brew.id}`}
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </article>
  );
};

export default BrewCard;
