import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";

import { PATHS } from "@/paths";
import MainLayout from "@/layouts/main-layout";

const Landing = lazy(() => import("@/pages/landing"));
const Restaurants = lazy(() => import("@/pages/restaurants"));
const RestaurantDetails = lazy(() => import("@/pages/restaurant-details"));

export const userRoutes: RouteObject[] = [
  {
    path: PATHS.APP.HOME,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<>Landing Skeleton</>}>
            <Landing />
          </Suspense>
        ),
      },
      {
        path: PATHS.APP.RESTAURANTS,
        element: (
          <Suspense fallback={<>Restaurants Skeleton</>}>
            <Restaurants />
          </Suspense>
        ),
      },
      {
        path: PATHS.APP.RESTAURANT_DETAILS(":id"),
        element: (
          <Suspense fallback={<>Restaurant Details Skeleton</>}>
            <RestaurantDetails />
          </Suspense>
        ),
      },
      { path: PATHS.APP.CONTACT, element: <>CONTACT PAGE</> },
      { path: PATHS.APP.CUISINES, element: <>CUISINES PAGE</> },
    ],
  },
];
