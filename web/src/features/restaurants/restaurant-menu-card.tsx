import { CheckCircle2, Plus } from "lucide-react";

import { Img } from "@/components/img";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/features/restaurants/types";

export function RestaurantMenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="bg-card border border-accent rounded-2xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-56 h-56 rounded-xl overflow-hidden shrink-0 relative group bg-neutral-100">
          <Img src={item.imgUrl} alt={`${item.name} image`} />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-sm text-muted-foreground mt-3">
                  {item.description}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-extrabold text-primary">
                  {formatPrice(item.unitPrice)}
                </span>
                <span className="block text-xs text-muted-foreground">
                  / guest
                </span>
              </div>
            </div>

            {/* <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline" className="p-3">
                Nut-Free
              </Badge>
              <Badge variant="outline" className="p-3">
                Gluten-Free Available
              </Badge>
              <Badge variant="secondary" className="p-3">
                Sommelier Pairing Ready
              </Badge>
            </div> */}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-accent mt-4">
            {item.isActive ? (
              <>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <CheckCircle2 className="text-success" size={16} />
                  Requires {item.prepTimeMinutes} min notice
                </span>
                <div className="flex items-center gap-3">
                  <Button variant="outline">Customize Course</Button>
                  <Button onClick={() => console.log(item.id)}>
                    <Plus />
                    <span>Add to Order</span>
                  </Button>
                </div>
              </>
            ) : (
              <p className="w-full text-sm text-center text-muted-foreground">
                This item not available for now
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
