import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import { PATHS } from "@/paths";
import { setFallbackImage } from "@/lib/utils";
import type { Restaurant } from "@/features/restaurants/types";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <article className="relative group bg-accent rounded-2xl overflow-hidden border hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer">
      <Link
        className="absolute inset-0 z-30 "
        to={PATHS.APP.RESTAURANT_DETAILS(restaurant.id)}
      >
        <span className="sr-only">View details</span>
      </Link>
      <div className="h-44 overflow-hidden relative">
        <img
          src={setFallbackImage(restaurant.coverUrl)}
          alt={`${restaurant.name} cover image`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <img
          src={setFallbackImage(restaurant.logoUrl)}
          alt={`${restaurant.name} logo image`}
          className="z-10 w-12 aspect-square rounded-full border-3 border-primary object-cover absolute right-3 top-3"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-title-md text-title-md font-bold text-on-surface group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
          <p className="font-sm text-sm text-muted-foreground mt-1">
            {restaurant.description}
          </p>
        </div>
        <div className="pt-4 mt-4 border-t border-surface-variant flex items-center justify-between font-label-md text-label-md text-primary font-semibold">
          <span>Browse menu items</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </article>
  );
}
