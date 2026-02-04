"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function TokenHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token") || searchParams.get("accessToken");

    if (token) {
      // Set the access token in localStorage
      localStorage.setItem("accessToken", token);

      // Get current pathname without query params
      const currentPath = window.location.pathname;

      // Redirect to the same path but without the token parameter
      router.replace(currentPath || "/");
    }
  }, [searchParams, router]);

  return null; // This component renders nothing
}
