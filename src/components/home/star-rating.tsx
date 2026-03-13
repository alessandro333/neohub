import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

export function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  const fullStars = Math.floor(rating);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxStars }, (_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < fullStars
              ? "fill-star-gold text-star-gold"
              : "fill-text-tertiary text-text-tertiary"
          }`}
        />
      ))}
      <span className="ml-1 text-xs font-medium text-text-secondary">
        {rating}
      </span>
    </div>
  );
}
