import { Clock3, Hash, Tag } from "lucide-react";

import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Img } from "@/components/img";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { MenuItem } from "@/features/restaurants/types";

export default function MenuItemDetails({ item }: { item: MenuItem }) {
  return (
    <Card className="gap-0">
      <div className="grid px-5 gap-5 sm:gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="group relative min-h-64 overflow-hidden rounded-xl md:min-h-80">
          <Img
            src={item.imgUrl}
            alt={`${item.name} image`}
            className="absolute inset-0"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-5 pt-16">
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Disabled"}
            </Badge>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <CardHeader className="p-0">
            <CardDescription>Menu item</CardDescription>
            <CardTitle className="text-2xl sm:text-3xl">{item.name}</CardTitle>
            <p className="text-muted-foreground">{item.description}</p>
          </CardHeader>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-3xl font-semibold text-primary">
                {formatPrice(item.unitPrice)}
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3">
              <Clock3 className="size-4 text-primary" aria-hidden="true" />
              <span className="font-medium">{item.prepTimeMinutes} min</span>
              <span className="text-sm text-muted-foreground">prep time</span>
            </div>
          </div>

          <CardContent className="grid gap-3 rounded-xl bg-muted/50 p-4 sm:grid-cols-2">
            <div className="flex min-w-0 items-center gap-3">
              <Hash
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Item ID</p>
                <p className="truncate font-medium">{item.id}</p>
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-3">
              <Tag
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Category ID</p>
                <p className="truncate font-medium">{item.menuCategoryId}</p>
              </div>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  );
}
