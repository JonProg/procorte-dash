"use client";

import {
  CalendarDays,
  Home,
  Plus,
  Scissors,
  Wallet,
} from "lucide-react";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useDashboardAppointment } from "@/providers/dashboard-appointment-context";

export function MobileBottomNav() {
  const pathname = usePathname();

  const {
    openNewAppointment,
  } = useDashboardAppointment();

  return (
    <nav className="fixed bottom-2 left-1/2 z-50 flex w-[calc(100%-18px)] max-w-md -translate-x-1/2 items-center justify-between rounded-[22px] border border-neutral-800 bg-[#0b0b0b]/95 p-1.5 shadow-2xl backdrop-blur md:hidden">
      <NavItem
        href="/dashboard"
        active={pathname === "/dashboard"}
        icon={<Home size={18} />}
        label="Início"
      />

      <NavItem
        href="/dashboard/appointments"
        active={pathname.startsWith("/dashboard/appointments")}
        icon={<CalendarDays size={18} />}
        label="Agenda"
      />

      {/* Botão central */}
      <button
        type="button"
        onClick={openNewAppointment}
        aria-label="Novo agendamento"
        className="flex h-14 w-14 -translate-y-4 items-center justify-center rounded-full border border-emerald-300/50 bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,.25)] transition hover:bg-emerald-400 active:scale-95"
      >
        <Plus
          size={29}
          strokeWidth={1.7}
        />
      </button>

      <NavItem
        href="/dashboard/finance"
        active={pathname.startsWith("/dashboard/finance")}
        icon={<Wallet size={18} />}
        label="Financeiro"
      />

      <NavItem
        href="/dashboard/services"
        active={pathname.startsWith("/dashboard/services")}
        icon={<Scissors size={18} />}
        label="Serviços"
      />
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
        "flex min-w-14.5 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-[10px] transition",
        active
          ? "bg-neutral-900 text-emerald-400"
          : "text-neutral-500 hover:text-neutral-300",
      )}
    >
      {icon}

      <span>{label}</span>
    </Link>
  );
}