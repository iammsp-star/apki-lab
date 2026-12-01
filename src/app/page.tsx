"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/useStore";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();
  const role = useStore((s) => s.role);

  useEffect(() => {
    if (role === "PATIENT") router.push("/booking");
    else if (role === "OWNER") router.push("/dashboard");
    else router.push("/dashboard");
  }, [role, router]);

  return null;
}
