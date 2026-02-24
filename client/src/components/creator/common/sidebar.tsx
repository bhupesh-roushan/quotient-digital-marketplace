"use client";

import { apiClient } from "@/lib/api/client";
import { FloatingDock, DockItem } from "@/components/ui/floating-dock";
import {
  BadgeDollarSign,
  Compass,
  Home,
  Library,
  LogOut,
  Package,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type LogoutResponse = {
  ok: boolean;
};

export default function CreatorSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onLogout() {
    if (loading) return;

    try {
      setLoading(true);
      const res = await apiClient.post<LogoutResponse>("/api/auth/logout");

      if (res?.data?.ok) {
        router.push("/login");
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const renderIcon = (
    IconComponent: React.ComponentType<{ className?: string }>,
    active: boolean,
    forceColor?: string
  ) => {
    return (
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
          active ? "bg-black text-white p-2" : "p-2"
        }`}
      >
        <IconComponent
          className={`h-5 w-5 ${
            forceColor
              ? forceColor
              : active
              ? "text-white"
              : "text-neutral-600 dark:text-neutral-300"
          }`}
        />
      </div>
    );
  };

  const items: DockItem[] = useMemo(() => {
    return [
      {
        title: "Home",
        icon: renderIcon(Home, pathname === "/"),
        href: "/",
      },
      {
        title: "Products",
        icon: renderIcon(
          Package,
          pathname === "/dashboard/products"
        ),
        href: "/dashboard/products",
      },
      {
        title: "Sales",
        icon: renderIcon(
          BadgeDollarSign,
          pathname === "/dashboard/sales"
        ),
        href: "/dashboard/sales",
      },
      {
        title: "Discover",
        icon: renderIcon(Compass, pathname === "/discover"),
        href: "/discover",
      },
      {
        title: "Library",
        icon: renderIcon(Library, pathname === "/library"),
        href: "/library",
      },
      {
        title: loading ? "Logging out..." : "Logout",
        icon: renderIcon(LogOut, false, "text-red-500"),
        onClick: onLogout,
      },
    ];
  }, [pathname, loading]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center">
      <FloatingDock
        items={items}
        desktopClassName="shadow-lg bg-white"
        mobileClassName=""
      />
    </div>
  );
}