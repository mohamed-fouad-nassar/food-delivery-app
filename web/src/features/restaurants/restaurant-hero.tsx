import { Bookmark, List, MapPin, Share2 } from "lucide-react";

import { Img } from "@/components/img";
import { Button } from "@/components/ui/button";
import RatingBadge from "@/components/rating-badge";
import type { Restaurant } from "@/features/restaurants/types";

function HeroImages({ restaurant }: { restaurant: Restaurant }) {
  return (
    <section className="w-full aspect-video bg-background relative overflow-hidden group">
      <Img src={restaurant.coverUrl} alt={`${restaurant.name} cover image`} />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-5 left-5 w-24 h-24 rounded-2xl bg-background border-2 border-primary/20 shadow-sm overflow-hidden">
        <Img src={restaurant.logoUrl} alt={`${restaurant.name} logo image`} />
      </div>
    </section>
  );
}

function HeroDetails({ restaurant }: { restaurant: Restaurant }) {
  return (
    <section className="p-6 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight leading-tight">
              {restaurant.name}
            </h1>

            <p className="text-muted-foreground font-medium">
              {restaurant.description ?? ""}
            </p>

            <RatingBadge
              rating={restaurant?.rating}
              count={restaurant.reviewCount}
            />

            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-primary" />
              <span className="text-muted-foreground">
                {restaurant.street}, {restaurant.city}, {restaurant.state}
              </span>
              <a
                className="text-primary font-medium underline underline-offset-4 hover:text-primary/70 ml-1"
                href="#map"
              >
                Map &amp; Directions
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
          <Button>
            <List />
            <span>Check the menu</span>
          </Button>

          <div className="flex items-center gap-2 self-center lg:self-end pt-1">
            <Button variant="outline" size="icon" title="Bookmark / Save">
              <Bookmark />
            </Button>
            <Button variant="outline" size="icon" title="Share Experience">
              <Share2 />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RestaurantHero({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-card border border-accent shadow-sm">
      <HeroImages restaurant={restaurant} />
      <HeroDetails restaurant={restaurant} />
    </div>
  );
}
