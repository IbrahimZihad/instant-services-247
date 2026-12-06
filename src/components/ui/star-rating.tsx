import { StarIcon } from "@/components/ui/icons";

type StarRatingProps = {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
};

const SIZES = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function StarRating({
  rating,
  size = "md",
  showValue = false,
  className = "",
}: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, rating));
  const percent = (clamped / 5) * 100;
  const starClass = SIZES[size];

  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`}
      aria-label={`${clamped.toFixed(1)} out of 5 stars`}
    >
      <span className="relative inline-flex" aria-hidden="true">
        <span className="flex gap-0.5 text-brand-900/15">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className={starClass} />
          ))}
        </span>
        <span
          className="absolute inset-0 flex gap-0.5 overflow-hidden text-signal"
          style={{ width: `${percent}%` }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className={`${starClass} shrink-0`} />
          ))}
        </span>
      </span>
      {showValue && (
        <span className="text-sm font-bold text-ink">{clamped.toFixed(1)}</span>
      )}
    </span>
  );
}
