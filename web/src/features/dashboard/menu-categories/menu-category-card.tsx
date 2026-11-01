import {
  Card,
  CardTitle,
  CardHeader,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { MenuCategory } from "@/features/restaurants/types";
import MenuCategoryActions from "@/features/dashboard/menu-categories/menu-category-actions";

export default function MenuCategoryCard({ item }: { item: MenuCategory }) {
  return (
    <Card key={item.id} size="sm">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="min-w-0">
          <CardTitle className="truncate">{item.name}</CardTitle>
          <CardDescription className="break-all">{item.id}</CardDescription>
        </div>
        <MenuCategoryActions item={item} />
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="text-muted-foreground">Status</span>
        <Badge>{item.status}</Badge>
      </CardContent>
    </Card>
  );
}
