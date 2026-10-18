"use client";

import {
  CalendarDays,
  Home,
  Scissors,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function MobileBottomNav() {
  const pathname = usePathname();

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!mounted) {
    return null;
  }

  return (
    <nav
      className="
        z-500
        fixed
        inset-x-0
        bottom-0
        border-t
        border-neutral-800
        bg-[#0b0b0b]
        md:hidden
      "
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="mx-auto flex h-16 w-full max-w-md">
        <NavItem
          href="/dashboard"
          active={pathname === "/dashboard"}
          icon={<Home size={20} strokeWidth={1.8} />}
          label="Início"
        />

        <NavItem
          href="/dashboard/appointments"
          active={pathname.startsWith("/dashboard/appointments")}
          icon={<CalendarDays size={20} strokeWidth={1.8} />}
          label="Agenda"
        />

        <NavItem
          href="/dashboard/services"
          active={pathname.startsWith("/dashboard/services")}
          icon={<Scissors size={20} strokeWidth={1.8} />}
          label="Serviços"
        />

        <NavItem
          href="/dashboard/finance"
          active={pathname.startsWith("/dashboard/finance")}
          icon={<Wallet size={20} strokeWidth={1.8} />}
          label="Financeiro"
        />
      </div>
    </nav>
  );
}

function NavItem({
  href,
  icon,
  label,
  active,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-1",
        "text-[10px] transition-colors",
        active
          ? "text-emerald-400"
          : "text-neutral-500 hover:text-neutral-300",
      )}
    >
      {icon}

      <span>{label}</span>
    </Link>
  );
}