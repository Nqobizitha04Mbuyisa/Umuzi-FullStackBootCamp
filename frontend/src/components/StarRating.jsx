import { Star } from 'lucide-react';

const StarRating = ({ value = 0, size = 16, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`Rating: ${value} out of 5`}
      data-testid="star-rating"
    >
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= value;
        return (
          <Star
            key={i}
            size={size}
            className={
              filled ? 'text-caramel fill-caramel' : 'text-latte fill-latte/60'
            }
            strokeWidth={1.6}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
