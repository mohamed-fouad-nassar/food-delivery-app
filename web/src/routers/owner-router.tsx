import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";

import { PATHS } from "@/paths";
import AllowRoles from "@/guards/allow-roles";
import { USER_ROLES } from "@/features/auth/types";
import RestaurantDashboardLayout from "@/layouts/restaurant-dashboard-layout";

const RestaurantDashboardHome = lazy(
  () => import("@/pages/dashboard/restaurants"),
);
const DashboardMenuItems = lazy(
  () => import("@/pages/dashboard/restaurants/menu-items"),
);
const DashboardCreateMenuItem = lazy(
  () => import("@/pages/dashboard/restaurants/menu-items/create"),
);
const DashboardUpdateMenuItem = lazy(
  () => import("@/pages/dashboard/restaurants/menu-items/update"),
);
const DashboardMenuItemDetails = lazy(
  () => import("@/pages/dashboard/restaurants/menu-items/details"),
);
const DashboardMenuCategories = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/index"),
);
const DashboardCreateMenuCategory = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/create"),
);
const DashboardUpdateMenuCategory = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/update"),
);
const DashboardMenuCategoryDetails = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/details"),
);

export const ownerRoutes: RouteObject[] = [
  {
    element: <AllowRoles roles={[USER_ROLES.RESTAURANT_OWNER]} />,
    children: [
      {
        path: PATHS.RESTAURANT.HOME,
        element: <RestaurantDashboardLayout />,
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<>Restaurant Dashboard Home Skeleton</>}>
                <RestaurantDashboardHome />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_CATEGORIES.INDEX,
            element: (
              <Suspense fallback={<>Dashboard Menu Categories Skeleton</>}>
                <DashboardMenuCategories />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_CATEGORIES.CREATE,
            element: (
              <Suspense fallback={<>Dashboard Create Menu Category Skeleton</>}>
                <DashboardCreateMenuCategory />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_CATEGORIES.UPDATE(":id"),
            element: (
              <Suspense fallback={<>Dashboard Update Menu Category Skeleton</>}>
                <DashboardUpdateMenuCategory />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_CATEGORIES.DETAILS(":id"),
            element: (
              <Suspense
                fallback={<>Dashboard Menu Category Details Skeleton</>}
              >
                <DashboardMenuCategoryDetails />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_ITEMS.INDEX,
            element: (
              <Suspense fallback={<>Dashboard Menu Items Skeleton</>}>
                <DashboardMenuItems />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_ITEMS.DETAILS(":id"),
            element: (
              <Suspense fallback={<>Dashboard Menu Item Details Skeleton</>}>
                <DashboardMenuItemDetails />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_ITEMS.CREATE,
            element: (
              <Suspense fallback={<>Dashboard Create Menu Item Skeleton</>}>
                <DashboardCreateMenuItem />
              </Suspense>
            ),
          },
          {
            path: PATHS.RESTAURANT.MENU_ITEMS.UPDATE(":id"),
            element: (
              <Suspense fallback={<>Dashboard Update Menu Item Skeleton</>}>
                <DashboardUpdateMenuItem />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
];
