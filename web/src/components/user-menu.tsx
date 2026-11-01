import {
  UserIcon,
  SettingsIcon,
  CreditCardIcon,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router";

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogoutBtn } from "@/features/auth/logout-btn";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { PATHS } from "@/paths";
import { Spinner } from "@/components/ui/spinner";
import { USER_ROLES } from "@/features/auth/types";
import type { UserRole } from "@/features/auth/validations";
import { useCurrentUser } from "@/features/auth/useCurrentUser";

type UserMenuLink = {
  label: string;
  Icon: LucideIcon;
  href: string;
  roles?: UserRole[];
};

const userMenuLinks: UserMenuLink[] = [
  {
    label: "Profile",
    Icon: UserIcon,
    href: PATHS.APP.PROFILE,
  },
  {
    label: "Orders",
    Icon: CreditCardIcon,
    href: PATHS.APP.ORDERS,
  },
  {
    label: "Settings",
    Icon: SettingsIcon,
    href: PATHS.APP.SETTINGS,
  },

  // restaurant owner links
  {
    label: "Restaurant Dashboard",
    Icon: LayoutDashboard,
    href: PATHS.RESTAURANT.HOME,
    roles: [USER_ROLES.RESTAURANT_OWNER],
  },
];

export function UserMenu() {
  const { isLoading, isRestoring, data } = useCurrentUser();

  if (isLoading || isRestoring) return <Spinner />;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarFallback>
                {data?.user.firstName.slice(0, 1)}
                {data?.user.lastName?.slice(0, 1)}
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-full">
        <DropdownMenuGroup>
          {userMenuLinks
            .filter((link) => {
              if (!link.roles) return true;
              return link.roles.includes(data?.user.role as UserRole);
            })
            .map(({ Icon, label, href }) => (
              <DropdownMenuItem key={href} render={<Link to={href} />}>
                <Icon />
                {label}
              </DropdownMenuItem>
            ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<LogoutBtn />} />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
