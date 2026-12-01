import { Outlet } from "react-router";
import { FileText, ChartLineIcon, LayoutDashboardIcon } from "lucide-react";

import { PATHS } from "@/paths";
import { SiteHeader } from "@/components/site-header";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const navLinks = [
  {
    title: "Home",
    href: PATHS.DELIVERY.HOME,
    icon: LayoutDashboardIcon,
  },
  {
    title: "Orders",
    href: PATHS.DELIVERY.ORDERS.INDEX,
    icon: FileText,
  },
  {
    title: "Analytics",
    href: "#",
    icon: ChartLineIcon,
  },
];

export default function DeliveryDashboardLayout() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <DashboardSidebar links={navLinks} />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 px-6 md:gap-6 md:py-6">
              <Outlet />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
