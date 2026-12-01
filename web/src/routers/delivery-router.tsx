import { Suspense } from "react";
import type { RouteObject } from "react-router";

import { PATHS } from "@/paths";
import AllowRoles from "@/guards/allow-roles";
import { USER_ROLES } from "@/features/auth/types";
import DeliveryDashboardLayout from "@/layouts/delivery-dashboard-layout";

export const deliveryRoutes: RouteObject[] = [
  {
    element: <AllowRoles roles={[USER_ROLES.DELIVERY]} />,
    children: [
      {
        path: PATHS.DELIVERY.HOME,
        element: <DeliveryDashboardLayout />,
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<>Delivery Dashboard Home Skeleton</>}>
                <>Delivery Person Home Page</>
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
];
