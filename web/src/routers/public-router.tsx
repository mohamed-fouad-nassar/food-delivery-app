import { lazy, Suspense } from "react";
import { Navigate } from "react-router";
import type { RouteObject } from "react-router";

import { PATHS } from "@/paths";
import GuestGuard from "@/guards/guest-guard";
import AuthLayout from "@/layouts/auth-layout";

const Login = lazy(() => import("@/pages/auth/login"));
const Register = lazy(() => import("@/pages/auth/register"));
const ActivateUser = lazy(() => import("@/pages/auth/activate-user"));
const ResetPassword = lazy(() => import("@/pages/auth/reset-password"));
const ForgetPassword = lazy(() => import("@/pages/auth/forget-password"));

import LoginSkeleton from "@/skeletons/pages/login.skeleton";
import RegisterSkeleton from "@/skeletons/pages/register.skeleton";
import ActivateUserSkeleton from "@/skeletons/pages/activate-user-skeleton";
import ResetPasswordSkeleton from "@/skeletons/pages/reset-password.skeleton";
import ForgetPasswordSkeleton from "@/skeletons/pages/forget-password.skeleton";

export const publicRoutes: RouteObject[] = [
  { path: "/", element: <Navigate to={PATHS.AUTH.LOGIN} replace /> },
  {
    element: <GuestGuard />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: PATHS.AUTH.LOGIN,
            element: (
              <Suspense fallback={<LoginSkeleton />}>
                <Login />
              </Suspense>
            ),
          },
          {
            path: PATHS.AUTH.REGISTER,
            element: (
              <Suspense fallback={<RegisterSkeleton />}>
                <Register />
              </Suspense>
            ),
          },
          {
            path: PATHS.AUTH.RESET_PASSWORD,
            element: (
              <Suspense fallback={<ResetPasswordSkeleton />}>
                <ResetPassword />
              </Suspense>
            ),
          },
          {
            path: PATHS.AUTH.FORGET_PASSWORD,
            element: (
              <Suspense fallback={<ForgetPasswordSkeleton />}>
                <ForgetPassword />
              </Suspense>
            ),
          },
          {
            path: PATHS.AUTH.USER_ACTIVATION,
            element: (
              <Suspense fallback={<ActivateUserSkeleton />}>
                <ActivateUser />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
];
