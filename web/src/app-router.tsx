import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router";

import { PATHS } from "@/paths";
import { USER_ROLES } from "@/features/auth/types";

import AuthLayout from "@/layouts/auth-layout";
import MainLayout from "@/layouts/main-layout";
import RestaurantDashboardLayout from "@/layouts/restaurant-dashboard-layout";

import UserGuard from "@/guards/user-guard";
import GuestGuard from "@/guards/guest-guard";
import AllowRoles from "@/guards/allow-roles";

import NotFound from "@/pages/not-found";

const Landing = lazy(() => import("@/pages/landing"));
const Login = lazy(() => import("@/pages/auth/login"));
const Register = lazy(() => import("@/pages/auth/register"));
const ActivateUser = lazy(() => import("@/pages/auth/activate-user"));
const ResetPassword = lazy(() => import("@/pages/auth/reset-password"));
const ForgetPassword = lazy(() => import("@/pages/auth/forget-password"));

const Restaurants = lazy(() => import("@/pages/restaurants"));
const RestaurantDetails = lazy(() => import("@/pages/restaurant-details"));

const RestaurantDashboardHome = lazy(
  () => import("@/pages/dashboard/restaurants"),
);

const DashboardMenuCategories = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/index"),
);
const DashboardMenuCategoryDetails = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/details"),
);
const DashboardCreateMenuCategory = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/create"),
);
const DashboardUpdateMenuCategory = lazy(
  () => import("@/pages/dashboard/restaurants/menu-categories/update"),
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

import LoginSkeleton from "@/skeletons/pages/login.skeleton";
import RegisterSkeleton from "@/skeletons/pages/register.skeleton";
import ActivateUserSkeleton from "@/skeletons/pages/activate-user-skeleton";
import ResetPasswordSkeleton from "@/skeletons/pages/reset-password.skeleton";
import ForgetPasswordSkeleton from "@/skeletons/pages/forget-password.skeleton";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={PATHS.AUTH.LOGIN} replace />} />

      <Route element={<GuestGuard />}>
        <Route element={<AuthLayout />}>
          <Route
            path={PATHS.AUTH.LOGIN}
            element={
              <Suspense fallback={<LoginSkeleton />}>
                <Login />
              </Suspense>
            }
          />
          <Route
            path={PATHS.AUTH.REGISTER}
            element={
              <Suspense fallback={<RegisterSkeleton />}>
                <Register />
              </Suspense>
            }
          />
          <Route
            path={PATHS.AUTH.RESET_PASSWORD}
            element={
              <Suspense fallback={<ResetPasswordSkeleton />}>
                <ResetPassword />
              </Suspense>
            }
          />
          <Route
            path={PATHS.AUTH.FORGET_PASSWORD}
            element={
              <Suspense fallback={<ForgetPasswordSkeleton />}>
                <ForgetPassword />
              </Suspense>
            }
          />
          <Route
            path={PATHS.AUTH.USER_ACTIVATION}
            element={
              <Suspense fallback={<ActivateUserSkeleton />}>
                <ActivateUser />
              </Suspense>
            }
          />
        </Route>
      </Route>

      <Route element={<UserGuard />}>
        <Route path={PATHS.APP.HOME} element={<MainLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<>Landing Skeleton</>}>
                <Landing />
              </Suspense>
            }
          />
          <Route
            path={PATHS.APP.RESTAURANTS}
            element={
              <Suspense fallback={<>Restaurants Skeleton</>}>
                <Restaurants />
              </Suspense>
            }
          />
          <Route
            path={PATHS.APP.RESTAURANT_DETAILS(":id")}
            element={
              <Suspense fallback={<>Restaurant Details Skeleton</>}>
                <RestaurantDetails />
              </Suspense>
            }
          />
          <Route path={PATHS.APP.CONTACT} element={<>CONTACT PAGE</>} />
          <Route path={PATHS.APP.CUISINES} element={<>CUISINES PAGE</>} />
        </Route>

        <Route element={<AllowRoles roles={[USER_ROLES.RESTAURANT_OWNER]} />}>
          <Route
            path={PATHS.RESTAURANT.HOME}
            element={<RestaurantDashboardLayout />}
          >
            <Route
              index
              element={
                <Suspense fallback={<>Restaurant Dashboard Home Skeleton</>}>
                  <RestaurantDashboardHome />
                </Suspense>
              }
            />
            {/* Menu Categories */}
            <Route
              path={PATHS.RESTAURANT.MENU_CATEGORIES.INDEX}
              element={
                <Suspense fallback={<>Dashboard Menu Categories Skeleton</>}>
                  <DashboardMenuCategories />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_CATEGORIES.CREATE}
              element={
                <Suspense
                  fallback={<>Dashboard Create Menu Category Skeleton</>}
                >
                  <DashboardCreateMenuCategory />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_CATEGORIES.UPDATE(":id")}
              element={
                <Suspense
                  fallback={<>Dashboard Update Menu Category Skeleton</>}
                >
                  <DashboardUpdateMenuCategory />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_CATEGORIES.DETAILS(":id")}
              element={
                <Suspense
                  fallback={<>Dashboard Menu Category Details Skeleton</>}
                >
                  <DashboardMenuCategoryDetails />
                </Suspense>
              }
            />
            {/* Menu Items */}
            <Route
              path={PATHS.RESTAURANT.MENU_ITEMS.INDEX}
              element={
                <Suspense fallback={<>Dashboard Menu Items Skeleton</>}>
                  <DashboardMenuItems />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_ITEMS.DETAILS(":id")}
              element={
                <Suspense fallback={<>Dashboard Menu Item Details Skeleton</>}>
                  <DashboardMenuItemDetails />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_ITEMS.CREATE}
              element={
                <Suspense fallback={<>Dashboard Create Menu Item Skeleton</>}>
                  <DashboardCreateMenuItem />
                </Suspense>
              }
            />
            <Route
              path={PATHS.RESTAURANT.MENU_ITEMS.UPDATE(":id")}
              element={
                <Suspense fallback={<>Dashboard Update Menu Item Skeleton</>}>
                  <DashboardUpdateMenuItem />
                </Suspense>
              }
            />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
