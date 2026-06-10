"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AutoRefresher({ isActive, intervalMs = 15000 }) {
  const router = useRouter();

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      router.refresh();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isActive, intervalMs, router]);

  return null;
}
