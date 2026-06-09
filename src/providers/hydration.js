"use client";

import { hydrateEntities } from "@/lib/db/hydration";
import { useEffect } from "react";

export default function Hydration({ children }) {
  useEffect(() => {
    hydrateEntities();
  }, []);

  return children;
}
