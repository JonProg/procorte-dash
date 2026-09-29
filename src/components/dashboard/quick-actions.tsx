"use client";

import {
  CalendarPlus,
  Scissors,
  CalendarCheck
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
  onViewAppointments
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
        title="Nova Serviço"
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
      onClick={onClick}
      className="text-left"
    >
      <Card className="flex flex-row gap-4 border border-neutral-800 bg-[#0d0d0d] p-4 py-5
      transition hover:border hover:border-green-600 hover:bg-green-950/60 hover:cursor-pointer">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/40 text-emerald-400">
          {icon}
        </div>

        <div>
          <p className="text-sm font-bold text-white">
            {title}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            {description}
          </p>
        </div>
      </Card>
    </button>
  );
}