"use client";

import { CalendarPlus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AppointmentsHeaderProps {
    onNewAppointment?: () => void;
}

export function AppointmentsHeader({
    onNewAppointment,
}: AppointmentsHeaderProps) {
    return (
        <header className="border-b border-border pb-5">
            {/* Desktop */}

            <div className="hidden items-center justify-between gap-4 sm:flex">
                <div className="flex items-center gap-3">
                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-primary/20
                            text-primary
                        "
                    >
                        <CalendarPlus size={22} />
                    </div>

                    <div>
                        <h1
                            className="
                                text-2xl
                                font-semibold
                                tracking-tight
                                text-foreground
                            "
                        >
                            Meus Agendamentos
                        </h1>

                        <p className="text-sm text-muted-foreground">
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
                        bg-primary
                        px-5
                        text-sm
                        font-medium
                        text-primary-foreground
                        transition-colors
                        hover:bg-primary-hover
                    "
                >
                    <Plus size={17} />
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
                        bg-primary
                        px-4
                        text-sm
                        font-medium
                        text-primary-foreground
                        transition-colors
                        hover:bg-primary-hover
                    "
                >
                    <CalendarPlus size={18} />
                    Novo Agendamento
                </Button>
            </div>
        </header>
    );
}