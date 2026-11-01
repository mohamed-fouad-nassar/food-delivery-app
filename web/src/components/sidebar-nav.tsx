import {
  FileText,
  Utensils,
  SquareMenu,
  ChartLineIcon,
  LayoutDashboardIcon,
} from "lucide-react";
import { Link, useLocation } from "react-router";

import { PATHS } from "@/paths";
import {
  SidebarMenu,
  SidebarGroup,
  SidebarContent,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

const navLinks = [
  {
    title: "Home",
    href: PATHS.RESTAURANT.HOME,
    icon: LayoutDashboardIcon,
  },
  {
    title: "Menu Categories",
    href: PATHS.RESTAURANT.MENU_CATEGORIES.INDEX,
    icon: SquareMenu,
  },
  {
    title: "Menu Items",
    href: PATHS.RESTAURANT.MENU_ITEMS.INDEX,
    icon: Utensils,
  },
  {
    title: "Orders",
    href: PATHS.RESTAURANT.ORDERS.INDEX,
    icon: FileText,
  },
  {
    title: "Analytics",
    href: "#",
    icon: ChartLineIcon,
  },
];

export function SidebarNav() {
  const { pathname } = useLocation();

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="flex flex-col gap-2">
          <SidebarMenu>
            {navLinks.map(({ title, href, icon: Icon }) => (
              <SidebarMenuItem key={title}>
                <SidebarMenuButton
                  isActive={href === pathname}
                  tooltip={title}
                  render={
                    <Link to={href}>
                      <Icon />
                      <span>{title}</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}
