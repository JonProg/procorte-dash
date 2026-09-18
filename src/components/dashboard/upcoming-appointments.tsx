"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { api } from "@/lib/api";
import Link from "next/link";

interface AppointmentService {
  id: string;
  serviceNameSnapshot: string;
  servicePriceSnapshot: string;
  durationMinutesSnapshot: number;
}

interface Appointment {
  id: string;
  startAt: string;
  endAt: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  customer: {
    id: string;
    name: string;
    phone: string;
  };
  services: AppointmentService[];
}

function formatTime(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Fortaleza",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(date));
}

function getDateInTimezone(date: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Fortaleza",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
}

function getTodayInTimezone() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Fortaleza",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getStatusLabel(status: Appointment["status"]) {
  switch (status) {
    case "CONFIRMED":
      return "Confirmado";
    case "PENDING":
      return "Pendente";
    case "CANCELLED":
      return "Cancelado";
    case "COMPLETED":
      return "Concluído";
    default:
      return status;
  }
}

function getStatusClass(status: Appointment["status"]) {
  switch (status) {
    case "CONFIRMED":
      return "border border-emerald-900/60 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-950/30";

    case "PENDING":
      return "border border-amber-900/60 bg-amber-950/30 text-amber-300 hover:bg-amber-950/30";

    case "CANCELLED":
      return "border border-red-900/60 bg-red-950/30 text-red-300 hover:bg-red-950/30";

    case "COMPLETED":
      return "border border-neutral-700 bg-neutral-900 text-neutral-300 hover:bg-neutral-900";

    default:
      return "border-neutral-800 bg-neutral-900 text-neutral-400";
  }
}

export function UpcomingAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAppointments() {
      try {
        const response = await api.get<Appointment[]>("/appointments");

        const today = getTodayInTimezone();

        const todayAppointments = response.data
          .filter(
            (appointment) =>
              getDateInTimezone(appointment.startAt) === today &&
              appointment.status !== "CANCELLED",
          )
          .sort(
            (a, b) =>
              new Date(a.startAt).getTime() -
              new Date(b.startAt).getTime(),
          )
          .slice(0, 4);

        setAppointments(todayAppointments);
      } catch (error) {
        console.error("Erro ao carregar agendamentos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadAppointments();

    const interval = setInterval(() => {
      loadAppointments();
    }, 30_000);

    return () => clearInterval(interval);
  }, []);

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

        <Link href="/dashboard/appointments"
        className="cursor-pointer text-xs text-muted-foreground hover:text-white"
        >
          Ver todos
        </Link>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Carregando agendamentos...
          </div>
        ) : appointments.length === 0 ? (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Nenhum agendamento para hoje.
          </div>
        ) : (
          <div className="divide-y divide-neutral-800">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center gap-4 p-4 text-white"
              >
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Clock3
                    size={15}
                    className="text-neutral-600"
                  />

                  {formatTime(appointment.startAt)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {appointment.customer.name}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {appointment.services
                      .map((service) => service.serviceNameSnapshot)
                      .join(" + ")}
                  </p>
                </div>

                <Badge
                  variant="default"
                  className={getStatusClass(appointment.status)}
                >
                  {getStatusLabel(appointment.status)}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
