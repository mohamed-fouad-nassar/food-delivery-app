import { Img } from "@/components/img";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { MenuItem } from "@/features/restaurants/types";
import MenuItemActions from "@/features/dashboard/menu-items/menu-item-actions";

export default function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <TableRow>
      <TableCell>{item.id}</TableCell>
      <TableCell>
        <Img
          src={item.imgUrl}
          alt={`${item.name} image`}
          className="w-30 rounded-xl"
        />
      </TableCell>
      <TableCell>{item.name}</TableCell>
      <TableCell>{item.prepTimeMinutes} Min</TableCell>
      <TableCell>
        <Badge variant={item.isActive ? "default" : "secondary"}>
          {item.isActive ? "Active" : "Disabled"}
        </Badge>
      </TableCell>
      <TableCell>{formatPrice(item.unitPrice)}</TableCell>
      <TableCell className="text-end">
        <MenuItemActions item={item} />
      </TableCell>
    </TableRow>
  );
}
