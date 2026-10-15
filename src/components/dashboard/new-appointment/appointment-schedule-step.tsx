
"use client";

import { ChevronLeft, ChevronRight, Clock, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";

type Service = {
  id: string;
  name: string;
  durationMinutes: number;
  price: number | string;
};

type WeekDay = {
  key: string;
  date: Date;
  dayName: string;
  dayNumber: number;
};

type Props = {
  date: string;
  time: string;
  weekDays: WeekDay[];
  monthLabel: string;
  todayKey: string;
  weekOffset: number;
  customerName: string;
  selectedServiceData: Service[];
  formattedDuration: string;
  availableTimes: string[];
  loadingSlots: boolean;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
};

export function AppointmentScheduleStep({
  date,
  time,
  weekDays,
  monthLabel,
  todayKey,
  weekOffset,
  customerName,
  selectedServiceData,
  formattedDuration,
  availableTimes,
  loadingSlots,
  onDateChange,
  onTimeChange,
  onPreviousWeek,
  onNextWeek,
}: Props) {
  const selectedDate = new Date(`${date}T12:00:00`);

  const formattedDate = selectedDate.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  return (
    <div className="space-y-5">
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Escolha a data</h3>
            <p className="text-sm capitalize text-muted-foreground">
              {monthLabel}
            </p>
          </div>

          <div className="flex gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Semana anterior"
              onClick={onPreviousWeek}
              disabled={weekOffset <= 0}
            >
              <ChevronLeft className="size-4" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Próxima semana"
              onClick={onNextWeek}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {weekDays.map((day) => {
            const isSelected = date === day.key;
            const isPast = day.key < todayKey;

            return (
              <button
                type="button"
                key={day.key}
                disabled={isPast}
                onClick={() => onDateChange(day.key)}
                className={`flex flex-col items-center gap-2 rounded-xl border px-2 py-3 transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card hover:bg-muted/50"
                }`}
              >
                <span className="text-xs capitalize">{day.dayName}</span>
                <span className="text-lg font-semibold">{day.dayNumber}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h3 className="font-medium">Horários disponíveis</h3>
          <p className="text-sm text-muted-foreground">
            {date ? formattedDate : "Selecione uma data"}
          </p>
        </div>

        {loadingSlots ? (
          <p className="rounded-lg border border-border p-6 text-center text-sm text-muted-foreground">
            Consultando disponibilidade...
          </p>
        ) : availableTimes.length === 0 ? (
          <p className="rounded-lg border border-border p-6 text-center text-sm text-muted-foreground">
            Nenhum horário disponível para esta data e combinação de serviços.
            Experimente outro dia.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {availableTimes.map((slot) => {
              const selected = time === slot;

              return (
                <button
                  type="button"
                  key={slot}
                  onClick={() => onTimeChange(slot)}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/60"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-card p-4">
        <h3 className="font-medium">Resumo do agendamento</h3>

        <div className="flex items-center gap-2 text-sm">
          <UserRound className="size-4 text-muted-foreground" />
          <span>{customerName || "Cliente não selecionado"}</span>
        </div>

        <div className="flex items-start gap-2 text-sm">
          <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <div>
            <p className="capitalize">
              {formattedDate}
              {time ? ` às ${time}` : ""}
            </p>
            <p className="text-xs text-muted-foreground">
              Duração estimada: {formattedDuration}
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-3">
          <p className="mb-2 text-sm text-muted-foreground">Serviços</p>

          <div className="space-y-2">
            {selectedServiceData.map((service) => (
              <div
                key={service.id}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span>{service.name}</span>
                <span className="shrink-0">
                  {Number(service.price).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
