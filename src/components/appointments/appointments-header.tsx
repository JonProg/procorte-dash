"use client";

import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppointmentsHeaderProps {
    onNewAppointment?: () => void;
}

export function AppointmentsHeader({
    onNewAppointment,
}: AppointmentsHeaderProps) {
    return (
        <header className="border-b border-neutral-900 pb-5">
            {/* Desktop */}
            <div className="hidden items-center justify-between gap-4 sm:flex">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/50 text-emerald-400">
                        <CalendarPlus size={22} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Meus Agendamentos
                        </h1>

                        <p className="text-sm text-neutral-500">
                            Gerencie os agendamentos da sua barbearia
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={onNewAppointment}
                    className="
                        h-11
                        gap-2
                        bg-emerald-500
                        px-5
                        text-sm
                        font-semibold
                        text-black
                        hover:bg-emerald-400
                    "
                >
                    <CalendarPlus size={18} />
                    Novo Agendamento
                </Button>
            </div>

            {/* Mobile */}
            <div className="flex sm:hidden">
                <Button
                    type="button"
                    onClick={onNewAppointment}
                    className="
                        h-10
                        w-full
                        gap-2
                        rounded-xl
                        bg-emerald-500
                        px-4
                        text-sm
                        font-semibold
                        text-black
                        hover:bg-emerald-400
                    "
                >
                    <CalendarPlus size={18} />
                    Novo Agendamento
                </Button>
            </div>
        </header>
    );
}