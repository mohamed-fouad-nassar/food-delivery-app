import type {
  MenuCategory,
  MenuCategoryStatus,
} from "@/features/restaurants/types";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import MenuCategoryActions from "@/features/dashboard/menu-categories/menu-category-actions";

export const badgeVariants = {
  PENDING: "secondary",
  ACTIVE: "default",
  SUSPENDED: "destructive",
} satisfies Record<MenuCategoryStatus, "default" | "secondary" | "destructive">;

export default function MenuCategoryRow({ item }: { item: MenuCategory }) {
  return (
    <TableRow key={item.id}>
      <TableCell className="font-medium">{item.id}</TableCell>
      <TableCell>{item.name}</TableCell>
      <TableCell>
        <Badge variant={badgeVariants[item.status]}>{item.status}</Badge>
      </TableCell>
      <TableCell className="text-right">
        <MenuCategoryActions item={item} />
      </TableCell>
    </TableRow>
  );
}
