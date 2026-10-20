import { CheckCircle2, Plus } from "lucide-react";

import { Img } from "@/components/img";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RestaurantMenuCard({ item }: { item?: any }) {
  console.log(item);

  return (
    <div className="bg-card border border-accent rounded-2xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-56 h-56 rounded-xl overflow-hidden shrink-0 relative group bg-neutral-100">
          <Img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAf5o_xUzazBxTbZX5s4qHQJoIjFGTfJCo-Wpu3zx3diiM_GMfd8Lw91tPaForqrPGsknJP0FqDyS7vYTRz_P8FXodHHxVC6N7hvbZyxG5I6G8HEXgOdMrvcDqTSkArBlUnal581bYd0UyNeO_e29AWWB3C4MzdSARtCAsdCO5PZeF1E8q0ZOJeuTGQPdaymegzkqv943P7dOhhD9uILlZfdfaSkiKltd8AjQL0UeKTK2iTpoZAVHr39w"
            alt="9-Course Autumn Reverie Tasting course"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">
                  9-Course Autumn Reverie Tasting
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Full evening progression from sea urchin royale to vintage
                  chocolate grand cru.
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-extrabold text-primary">
                  $240
                </span>
                <span className="block text-xs text-muted-foreground">
                  / guest
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Features Brittany Blue Lobster, Charred Matsutake in dashi
              emulsion, and A5 Miyazaki Wagyu. Dispatched in thermal micro-vault
              boxes with heating stones.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline" className="p-3">
                Nut-Free
              </Badge>
              <Badge variant="outline" className="p-3">
                Gluten-Free Available
              </Badge>
              <Badge variant="secondary" className="p-3">
                Sommelier Pairing Ready
              </Badge>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-accent mt-4">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <CheckCircle2 className="text-success" size={16} />
              Requires 45 min notice
            </span>
            <div className="flex items-center gap-3">
              <Button variant="outline">Customize Course</Button>
              <Button>
                <Plus />
                <span>Add to Order</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
