import { useRoutes } from "react-router";
import type { RouteObject } from "react-router";

import NotFound from "@/pages/not-found";

import UserGuard from "@/guards/user-guard";

import { userRoutes } from "@/routers/user-router";
import { ownerRoutes } from "@/routers/owner-router";
import { publicRoutes } from "@/routers/public-router";
import { deliveryRoutes } from "@/routers/delivery-router";

const routes: RouteObject[] = [
  ...publicRoutes,
  {
    element: <UserGuard />,
    children: [...userRoutes, ...ownerRoutes, ...deliveryRoutes],
  },
  { path: "*", element: <NotFound /> },
];

export default function AppRouter() {
  return useRoutes(routes);
}
