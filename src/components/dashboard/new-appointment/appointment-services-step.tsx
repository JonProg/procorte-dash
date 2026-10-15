"use client";

import { Check, Clock, Scissors } from "lucide-react";
import Image from "next/image";

type Service = {
  id: string;
  name: string;
  description?: string | null;
  durationMinutes: number;
  price: number | string;
  active: boolean;
  imageUrl?: string | null;
};

type Props = {
  services: Service[];
  loading: boolean;
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
};

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${remainingMinutes} min`;
  if (remainingMinutes === 0) return `${hours}h`;

  return `${hours}h ${remainingMinutes}min`;
};

export function AppointmentServicesStep({
  services,
  loading,
  selectedServices,
  onToggleService,
}: Props) {
  const selected = services.filter((service) =>
    selectedServices.includes(service.id),
  );

  const totalDuration = selected.reduce(
    (total, service) => total + service.durationMinutes,
    0,
  );

  const totalPrice = selected.reduce(
    (total, service) => total + Number(service.price),
    0,
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h3 className="text-base font-semibold text-foreground">
          Escolha os serviços
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Selecione um ou mais serviços para este agendamento.
        </p>
      </div>

      {loading ? (
        <div className="flex min-h-32 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Carregando serviços...
          </p>
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-6 text-center">
          <Scissors className="mx-auto mb-3 size-8 text-muted-foreground" />

          <p className="text-sm font-medium text-foreground">
            Nenhum serviço disponível
          </p>

          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Cadastre ou ative um serviço antes de criar um agendamento.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {services.map((service) => {
            const isSelected = selectedServices.includes(service.id);

            return (
              <button
                type="button"
                key={service.id}
                onClick={() => onToggleService(service.id)}
                aria-pressed={isSelected}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-muted-foreground/40 hover:bg-muted/30"
                }`}
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                  {service.imageUrl ? (
                    <Image
                      src={service.imageUrl}
                      alt={service.name}
                      fill
                      unoptimized
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <Scissors className="size-5 text-muted-foreground" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {service.name}
                  </p>

                  {service.description && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5 shrink-0" />
                      {formatDuration(service.durationMinutes)}
                    </span>

                    <span className="font-semibold text-foreground">
                      {Number(service.price).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground/40 bg-transparent"
                  }`}
                >
                  {isSelected && <Check className="size-3.5" />}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-muted-foreground">
            {selected.length}{" "}
            {selected.length === 1 ? "serviço selecionado" : "serviços selecionados"}
          </span>

          <span className="font-medium text-foreground">
            {formatDuration(totalDuration)}
          </span>
        </div>

        <div className="my-4 border-t border-border" />

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">Valor total</span>

          <span className="text-xl font-bold tracking-tight text-foreground">
            {totalPrice.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </div>
      </div>
    </div>
  );
}