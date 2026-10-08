"use client";

import {
    CalendarPlus,
    Scissors,
    CalendarCheck,
} from "lucide-react";

import { Card } from "@/components/ui/card";

interface QuickActionsProps {
    onNewAppointment: () => void;
    onNewService: () => void;
    onViewAppointments: () => void;
}

export function QuickActions({
    onNewAppointment,
    onNewService,
    onViewAppointments,
}: QuickActionsProps) {
    return (
        <div className="grid gap-3 md:grid-cols-3">
            <Action
                icon={<CalendarPlus size={20} />}
                title="Novo Agendamento"
                description="Criar agendamento rápido"
                onClick={onNewAppointment}
            />

            <Action
                icon={<Scissors size={20} />}
                title="Novo Serviço"
                description="Criar novo serviço"
                onClick={onNewService}
            />

            <Action
                icon={<CalendarCheck size={20} />}
                title="Ver Agendamentos"
                description="Gerenciar todos os horários"
                onClick={onViewAppointments}
            />
        </div>
    );
}

function Action({
    icon,
    title,
    description,
    onClick,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick?: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="group w-full text-left"
        >
            <Card
                className="
                    flex
                    flex-row
                    gap-4
                    border
                    border-border
                    bg-card
                    p-4
                    py-5
                    transition-all
                    duration-200
                    hover:border-primary-hover
                    group-hover:cursor-pointer
                "
            >
                {/* Ícone */}
                <div
                    className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/12
                        text-primary
                        transition-colors
                        duration-200
                    "
                >
                    {icon}
                </div>

                {/* Conteúdo */}
                <div className="min-w-0">
                    <p
                        className="
                            text-sm
                            font-bold
                            text-foreground
                        "
                    >
                        {title}
                    </p>

                    <p
                        className="
                            mt-1
                            text-xs
                            text-muted-foreground
                        "
                    >
                        {description}
                    </p>
                </div>
            </Card>
        </button>
    );
}