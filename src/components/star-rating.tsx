import { StarIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const MAX_RATING = 5;
const MIN_RATING = 0;

interface StarRatingProps {
  rating: number;
  className?: string;
  iconClassName?: string;
  text?: string;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  hoverRating?: number;
  onHover?: (rating: number) => void;
  onMouseLeave?: () => void;
};

export const StarRating = ({
  rating,
  className,
  iconClassName,
  text,
  interactive = false,
  onRatingChange,
  hoverRating,
  onHover,
  onMouseLeave,
}: StarRatingProps) => {
  const safeRating = Math.max(MIN_RATING, Math.min(rating, MAX_RATING));
  const displayRating = hoverRating !== undefined ? hoverRating : safeRating;

  return (
  <div className={cn("flex items-center gap-x-1", className)}>
    {Array.from({ length: MAX_RATING }).map((_, index) => (
      <StarIcon
        key={index}
        className={cn(
          "size-4",
          index < displayRating ? "fill-black" : "",
          interactive && "cursor-pointer transition-colors hover:fill-yellow-400",
          iconClassName,
        )}
        onClick={() => {
          if (interactive && onRatingChange) {
            onRatingChange(index + 1);
          }
        }}
        onMouseEnter={() => {
          if (interactive && onHover) {
            onHover(index + 1);
          }
        }}
        onMouseLeave={() => {
          if (interactive && onMouseLeave) {
            onMouseLeave();
          }
        }}
      />
    ))}
    {text && <p>{text}</p>}
  </div>
)
};