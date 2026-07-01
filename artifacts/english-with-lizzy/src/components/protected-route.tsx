import { useAuth } from "@/hooks/use-auth";
import { Redirect, useLocation } from "wouter";
import { ReactNode } from "react";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [location] = useLocation();

  if (!isAuthenticated) {
    return <Redirect to={`/login?returnTo=${encodeURIComponent(location)}`} />;
  }

  return <>{children}</>;
}