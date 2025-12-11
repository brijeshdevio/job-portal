import { Navigate, Outlet } from "react-router-dom";
import { AuthLayout } from "../layout/AuthLayout";
import { useAuth } from "../providers";
import { MainLayout } from "../layout/MainLayout";

export function AuthRoute({ restricted = true }: { restricted?: boolean }) {
  const { isAuthenticated, user } = useAuth();

  if (restricted === false) {
    return (
      <MainLayout>
        <Outlet />
      </MainLayout>
    );
  }

  return isAuthenticated && user ? (
    <Navigate to={"/jobs"} replace />
  ) : (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  );
}
