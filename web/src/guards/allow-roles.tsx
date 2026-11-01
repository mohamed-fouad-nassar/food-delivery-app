import { Outlet } from "react-router";

import type { UserRole } from "@/features/auth/validations";
import { useCurrentUser } from "@/features/auth/useCurrentUser";

export default function AllowRoles({ roles }: { roles: UserRole[] }) {
  const { data } = useCurrentUser();

  // @TODO: add error component or redirect to 403 page later
  if (!data?.user || !roles.includes(data.user.role))
    return <>YOU HAVE NO PERMISSIONS TO ACCESS THIS PAGE</>;

  return <Outlet />;
}
