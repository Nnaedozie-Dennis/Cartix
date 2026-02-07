"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: ("admin" | "seller" | "buyer")[];
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !role || !allowedRoles.includes(role))) {
      router.push("/auth/sign-in");
    }
  }, [user, role, loading, router, allowedRoles]);

  if (loading || !user || !role) {
    return <div>Loading...</div>; // Or skeleton
  }

  return <>{children}</>;
}
