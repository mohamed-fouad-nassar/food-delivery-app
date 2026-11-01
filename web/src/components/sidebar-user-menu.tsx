import {
  BellIcon,
  Settings,
  ChevronRight,
  CircleUserRoundIcon,
} from "lucide-react";
import { Link } from "react-router";

import {
  useSidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { LogoutBtn } from "@/features/auth/logout-btn";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const userMenuLinks = [
  {
    title: "Profile",
    icon: CircleUserRoundIcon,
    href: "#",
  },
  {
    title: "Notifications",
    icon: BellIcon,
    href: "#",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "#",
  },
];

export function SidebarUserMenu() {
  const { isMobile } = useSidebar();
  const { isLoading, isRestoring, data } = useCurrentUser();

  if (isLoading || isRestoring) return <Spinner />;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <Avatar className="size-8 rounded-full">
              <AvatarFallback>
                {data?.user.firstName.slice(0, 1)}
                {data?.user.lastName?.slice(0, 1)}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">
                {data?.user.firstName} {data?.user.lastName}
              </span>
              <span className="truncate text-xs text-foreground/70">
                {data?.user.email}
              </span>
            </div>
            <ChevronRight className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={4}
            className="min-w-56"
            side={isMobile ? "bottom" : "right"}
          >
            <DropdownMenuGroup>
              {userMenuLinks.map(({ title, icon: Icon, href }) => (
                <DropdownMenuItem
                  key={title}
                  nativeButton={false}
                  render={<Link to={href} />}
                >
                  <Icon />
                  {title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<LogoutBtn />} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
