"use client";

import { CalendarPlus, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppointmentsHeaderProps {
    onNewAppointment?: () => void;
}

export function AppointmentsHeader({
    onNewAppointment,
}: AppointmentsHeaderProps) {

    return (
        <header className="flex flex-col gap-4 border-b border-neutral-900 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/50 text-emerald-400">
                    <Scissors size={22} />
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
                    w-full
                    gap-2
                    bg-emerald-500
                    px-5
                    text-sm
                    font-semibold
                    text-black
                    hover:bg-emerald-400
                    sm:w-auto
                "
            >
                <CalendarPlus size={18} />
                Novo Agendamento
            </Button>
        </header>
    );
}