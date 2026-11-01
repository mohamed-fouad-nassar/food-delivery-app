import { Link } from "react-router";
import { Eye, MoreHorizontalIcon, Pencil } from "lucide-react";

import { PATHS } from "@/paths";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/features/restaurants/types";

export default function MenuItemActions({ item }: { item: MenuItem }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="size-8">
            <MoreHorizontalIcon />
            <span className="sr-only">Actions for {item.name}</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-full">
        <DropdownMenuItem
        // render={<Link to={PATHS.RESTAURANT.MENU_ITEMS.DETAILS(item.id)} />}
        >
          <Eye />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem
          nativeButton={false}
          render={<Link to={PATHS.RESTAURANT.MENU_ITEMS.UPDATE(item.id)} />}
        >
          <Pencil />
          Edit
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
