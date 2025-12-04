// src/app/AuthProvider.tsx
"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/authStore";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { login } = useAuth();

  useEffect(() => {
    const savedUser = localStorage.getItem("globalhands_user");
    if (savedUser) {
      const { email, name } = JSON.parse(savedUser);
      login(email, name);
    }
  }, [login]);

  return <>{children}</>;
}