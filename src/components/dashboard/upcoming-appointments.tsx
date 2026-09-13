import { Clock3 } from "lucide-react";

import {
  Badge,
} from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const appointments = [
  {
    time: "09:00",
    name: "Carlos Eduardo",
    service: "Corte Degradê",
    status: "Confirmado",
  },
  {
    time: "10:30",
    name: "Mateus Silva",
    service: "Corte + Barba",
    status: "Confirmado",
  },
  {
    time: "13:00",
    name: "João Victor",
    service: "Barba",
    status: "Pendente",
  },
  {
    time: "14:30",
    name: "Rafael Lima",
    service: "Corte Degradê",
    status: "Confirmado",
  },
];

export function UpcomingAppointments() {
  return (
    <Card className="border border-neutral-800 bg-[#0b0b0b] p-4">
      <CardHeader className="flex flex-row items-center justify-between border-b border-neutral-800">
        <div>
          <CardTitle className="text-base text-white">
            Próximos horários
          </CardTitle>

          <CardDescription>
            Agendamentos de hoje
          </CardDescription>
        </div>

        <button className="text-xs text-muted-foreground hover:text-white cursor-pointer">
          Ver todos
        </button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="divide-y divide-neutral-800">
          {appointments.map((appointment) => (
            <div
              key={appointment.time}
              className="flex items-center gap-4 p-4 text-white"
            >
              <div className="flex items-center gap-1 text-sm font-bold">
                <Clock3
                  size={15}
                  className="text-neutral-600"
                />

                {appointment.time}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {appointment.name}
                </p>

                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {appointment.service}
                </p>
              </div>

              <Badge
                variant={
                  appointment.status === "Confirmado"
                    ? "default"
                    : "secondary"
                }
                className={
                  appointment.status === "Confirmado"
                    ? "border border-emerald-900/60 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-950/30"
                    : "border-neutral-800 bg-neutral-900 text-neutral-400"
                }
              >
                {appointment.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}