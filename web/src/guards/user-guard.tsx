import { Navigate, Outlet, useLocation } from "react-router";

import { PATHS } from "@/paths";
import { Spinner } from "@/components/ui/spinner";
import { useCurrentUser } from "@/features/auth/useCurrentUser";

export default function UserGuard() {
  const location = useLocation();
  const { isLoading, isRestoring, data } = useCurrentUser();

  if (isRestoring || isLoading) return <Spinner />;
  if (!data?.user)
    return (
      <Navigate to={PATHS.AUTH.LOGIN} replace state={{ from: location }} />
    );

  return <Outlet />;
}
