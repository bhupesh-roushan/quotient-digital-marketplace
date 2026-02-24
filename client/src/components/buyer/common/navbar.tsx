"use client";

import { apiClient } from "@/lib/api/client";
import { FloatingDock, DockItem } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconCompass,
  IconLibrary,
  IconLayoutDashboard,
  IconLogin,
  IconLogout,
} from "@tabler/icons-react";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type LogoutResponse = {
  ok: boolean;
};

function BuyerNavbar({ isUserLoggedIn }: { isUserLoggedIn: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (loading) return;

    try {
      setLoading(true);
      const res = await apiClient.post<LogoutResponse>("/api/auth/logout");

      if (res?.data?.ok) {
        router.push("/login");
        router.refresh();
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  }

  const renderIcon = (
    IconComponent: React.ComponentType<{ className?: string }>,
    active: boolean
  ) => {
    return (
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
          active ? "bg-black p-2" : "p-2"
        }`}
      >
        <IconComponent
          className={`h-5 w-5 ${
            active
              ? "text-white"
              : "text-neutral-600 dark:text-neutral-300"
          }`}
        />
      </div>
    );
  };

  const items: DockItem[] = useMemo(() => {
    const base: DockItem[] = [
      {
        title: "Home",
        icon: renderIcon(IconHome, pathname === "/"),
        href: "/",
      },
      {
        title: "Discover",
        icon: renderIcon(IconCompass, pathname === "/discover"),
        href: "/discover",
      },
      {
        title: "Library",
        icon: renderIcon(IconLibrary, pathname === "/library"),
        href: "/library",
      },
    ];

    if (isUserLoggedIn) {
      base.push(
        {
          title: "Dashboard",
          icon: renderIcon(
            IconLayoutDashboard,
            pathname === "/dashboard/products"
          ),
          href: "/dashboard/products",
        },
        {
          title: loading ? "Logging out..." : "Logout",
          icon: (
            <div className="flex items-center justify-center rounded-full p-2">
              <IconLogout
                className={`h-5 w-5 ${
                  loading ? "text-neutral-400" : "text-red-500"
                }`}
              />
            </div>
          ),
          onClick: handleLogout,
        }
      );
    } else {
      base.push({
        title: "Login",
        icon: renderIcon(IconLogin, pathname === "/login"),
        href: "/login",
      });
    }

    return base;
  }, [pathname, isUserLoggedIn, loading]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center flex-row">
      <FloatingDock
        items={items}
        desktopClassName="shadow-lg bg-white"
        mobileClassName=""
      />
    </div>
  );
}

export default BuyerNavbar;
