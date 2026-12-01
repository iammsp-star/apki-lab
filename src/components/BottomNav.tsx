"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  PlusCircle,
  MapPin,
  FileText,
  UserCircle,
} from "lucide-react";
import Link from "next/link";

const NAV = [
  { href: "/booking", label: "Book", icon: PlusCircle, active: "/booking" },
  { href: "/tracking", label: "Tracking", icon: MapPin, active: "/tracking" },
  { href: "/reports", label: "Reports", icon: FileText, active: "/reports" },
  { href: "/profile", label: "Profile", icon: UserCircle, active: "/profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-16 border-t border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="flex items-center justify-around h-full px-2 sm:px-6">
        {NAV.map((item) => {
          const active = pathname === item.active;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                active ? "text-primary" : "text-slate-500",
              )}
            >
              <item.icon
                className={cn("w-5 h-5", active ? "text-primary" : "text-slate-400")}
              />
              <span className={cn("text-[10px] leading-none", active ? "font-semibold" : "font-normal")}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
