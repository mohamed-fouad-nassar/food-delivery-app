import { Link } from "react-router";

import { PATHS } from "@/paths";
import {
  Sidebar,
  SidebarMenu,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import Logo from "@/components/logo";
import { SidebarUserMenu } from "@/components/sidebar-user-menu";
import { SidebarNav, type TLink } from "@/components/sidebar-nav";

export function DashboardSidebar({ links }: { links: TLink[] }) {
  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={
                <Link to={PATHS.APP.HOME}>
                  <Logo />
                </Link>
              }
              className="py-10 bg-transparent!"
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarNav links={links} />

      <SidebarFooter>
        <SidebarUserMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
