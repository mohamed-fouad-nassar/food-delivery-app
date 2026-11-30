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
import MenuItemActions from "@/features/dashboard/menu-items/menu-item-actions";

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <Card className="gap-0">
      <CardHeader>
        <Img
          src={item.imgUrl}
          alt={`${item.name} image`}
          className="rounded-xl"
        />
        <div className="flex items-start justify-between gap-3">
          <CardTitle>{item.name}</CardTitle>
          <MenuItemActions item={item} />
        </div>
        <CardDescription className="mt-1 mb-3">ID: {item.id}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <span className="text-muted-foreground">
          {item.prepTimeMinutes} min
        </span>
        <Badge variant={item.isActive ? "default" : "secondary"}>
          {item.isActive ? "Active" : "Disabled"}
        </Badge>
        <span className="font-semibold">{formatPrice(item.unitPrice)}</span>
      </CardContent>
    </Card>
  );
}
