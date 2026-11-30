import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function RatingBadge({
  rating,
  count,
}: {
  rating: number | null;
  count: number;
}) {
  return (
    <Badge className="px-5 py-3">
      <Star />
      <span>{rating ?? 0}</span>
      <span className="text-secondary font-normal text-xs ml-1">
        ({count > 0 ? `${count} reviews` : "No Reviews Yet"})
      </span>
    </Badge>
  );
}
