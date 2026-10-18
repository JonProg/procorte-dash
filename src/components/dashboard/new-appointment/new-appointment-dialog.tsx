"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { AppointmentSteps } from "@/components/dashboard/new-appointment/appointment-steps";
import { AppointmentClientStep } from "@/components/dashboard/new-appointment/appointment-client-step";
import { AppointmentServicesStep } from "@/components/dashboard/new-appointment/appointment-services-step";
import { AppointmentScheduleStep } from "@/components/dashboard/new-appointment/appointment-schedule-step";
import { AppointmentStatusSelect } from "@/components/appointments/appointment-status-select";

type Customer = {
  id: string;
  name: string;
  phone: string;
  active: boolean;
};

type Service = {
  id: string;
  name: string;
  description?: string | null;
  durationMinutes: number;
  price: number | string;
  active: boolean;
  imageUrl?: string | null;
};

type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED";

type WeekDay = {
  key: string;
  date: Date;
  dayName: string;
  dayNumber: number;
};

type AvailabilityResponse = {
  availableSlots: string[];
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: () => void;
};

const formatDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

const getStartOfWeek = (date: Date) => {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    result.setDate(result.getDate() - result.getDay());

    return result;
};

const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes} min`;
    if (remainingMinutes === 0) return `${hours}h`;

    return `${hours}h ${remainingMinutes}min`;
};

export function NewAppointmentDialog({
    open,
    onOpenChange,
    onCreated,
}: Props) {
    const [step, setStep] = useState(1);

    const [customers, setCustomers] = useState<Customer[]>([]);
    const [services, setServices] = useState<Service[]>([]);

    const [loadingCustomers, setLoadingCustomers] = useState(false);
    const [loadingServices, setLoadingServices] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [saving, setSaving] = useState(false);

    const [clientId, setClientId] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [whatsapp, setWhatsapp] = useState("");

    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [availableTimes, setAvailableTimes] = useState<string[]>([]);

    const [status, setStatus] = useState<AppointmentStatus>("PENDING");
    const [date, setDate] = useState(() => formatDateKey(new Date()));
    const [time, setTime] = useState("");
    const [weekOffset, setWeekOffset] = useState(0);

    const selectedServiceData = useMemo(
        () => services.filter((service) => selectedServices.includes(service.id)),
        [services, selectedServices],
    );

    const totalDuration = useMemo(
        () =>
        selectedServiceData.reduce(
            (total, service) => total + service.durationMinutes,
            0,
        ),
        [selectedServiceData],
    );

    const totalPrice = useMemo(
        () =>
        selectedServiceData.reduce(
            (total, service) => total + Number(service.price),
            0,
        ),
        [selectedServiceData],
    );

    const weekDays = useMemo<WeekDay[]>(() => {
        const start = getStartOfWeek(
        addDays(new Date(), weekOffset * 7),
        );

        return Array.from({ length: 7 }, (_, index) => {
        const day = addDays(start, index);

        return {
            key: formatDateKey(day),
            date: day,
            dayName: day.toLocaleDateString("pt-BR", {
            weekday: "short",
            }),
            dayNumber: day.getDate(),
        };
        });
    }, [weekOffset]);

    const monthLabel = useMemo(() => {
        const selectedWeek = weekDays[0]?.date ?? new Date();

        return selectedWeek.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
        });
    }, [weekDays]);

    const todayKey = formatDateKey(new Date());

    const resetForm = useCallback(() => {
        setStep(1);
        setClientId("");
        setCustomerName("");
        setWhatsapp("");
        setSelectedServices([]);
        setAvailableTimes([]);
        setStatus("PENDING");
        setDate(formatDateKey(new Date()));
        setTime("");
        setWeekOffset(0);
        setLoadingSlots(false);
    }, []);

    useEffect(() => {
        if (!open) return;

        let cancelled = false;

        async function loadInitialData() {
        setLoadingCustomers(true);
        setLoadingServices(true);

        try {
            const [customersResponse, servicesResponse] = await Promise.all([
            api.get<Customer[]>("/customers"),
            api.get<Service[]>("/services"),
            ]);

            if (cancelled) return;

            setCustomers(
            customersResponse.data.filter((customer) => customer.active),
            );

            setServices(
            servicesResponse.data.filter((service) => service.active),
            );
        } catch {
            if (!cancelled) {
            toast.error("Não foi possível carregar clientes e serviços.");
            }
        } finally {
            if (!cancelled) {
            setLoadingCustomers(false);
            setLoadingServices(false);
            }
        }
        }

        void loadInitialData();

        return () => {
        cancelled = true;
        };
    }, [open]);

    useEffect(() => {
        if (
        !open ||
        step !== 3 ||
        selectedServices.length === 0 ||
        !date
        ) {
        return;
        }

        let cancelled = false;

        async function loadAvailability() {
        setLoadingSlots(true);

        try {
            const response = await api.get<AvailabilityResponse>(
                "/appointments/availability",
                {
                    params: {
                        date,
                        serviceIds: selectedServices.join(","),
                    },
                },
            );

            if (cancelled) return;

            const slots = response.data.availableSlots ?? [];

            setAvailableTimes(slots);

            setTime((currentTime) =>
            slots.includes(currentTime) ? currentTime : "",
            );
        } catch {
            if (!cancelled) {
            setAvailableTimes([]);
            setTime("");
            toast.error(
                "Não foi possível consultar os horários disponíveis.",
            );
            }
        } finally {
            if (!cancelled) {
            setLoadingSlots(false);
            }
        }
        }

        void loadAvailability();

        return () => {
        cancelled = true;
        };
    }, [open, step, date, selectedServices]);

    const handleClientChange = (
        id: string,
        name: string,
        phone: string,
    ) => {
        setClientId(id);
        setCustomerName(name);
        setWhatsapp(phone);
    };

    const handleToggleService = (serviceId: string) => {
        setSelectedServices((current) =>
        current.includes(serviceId)
            ? current.filter((id) => id !== serviceId)
            : [...current, serviceId],
        );

        setTime("");
        setAvailableTimes([]);
    };

    const handleDateChange = (newDate: string) => {
        setDate(newDate);
        setTime("");
        setAvailableTimes([]);
    };

    const handleNext = () => {
        if (step === 1) {
        if (!customerName.trim() || !whatsapp.trim()) {
            toast.error("Informe o nome e o WhatsApp do cliente.");
            return;
        }

        const digits = whatsapp.replace(/\D/g, "");

        if (digits.length < 10 || digits.length > 13) {
            toast.error("Informe um número de WhatsApp válido.");
            return;
        }
        }

        if (step === 2 && selectedServices.length === 0) {
        toast.error("Selecione pelo menos um serviço.");
        return;
        }

        setStep((current) => Math.min(current + 1, 3));
    };

    const handleSubmit = async () => {
        if (!customerName.trim() || !whatsapp.trim()) {
        toast.error("Confira os dados do cliente.");
        setStep(1);
        return;
        }

        if (selectedServices.length === 0) {
        toast.error("Selecione pelo menos um serviço.");
        setStep(2);
        return;
        }

        if (!date || !time) {
        toast.error("Selecione a data e o horário.");
        return;
        }

        if (!availableTimes.includes(time)) {
        toast.error("Esse horário não está mais disponível. Consulte novamente.");
        return;
        }

        // Considera o fuso horário local do navegador.
        // Se o navegador puder usar um fuso diferente da barbearia,
        // converta usando o timezone configurado para a barbearia.
        const startAt = new Date(`${date}T${time}:00`);

        if (Number.isNaN(startAt.getTime())) {
        toast.error("A data ou o horário informado é inválido.");
        return;
        }

        setSaving(true);

        try {
        const response = await api.post("/appointments", {
            customerName: customerName.trim(),
            customerPhone: whatsapp.replace(/\D/g, ""),
            startAt: startAt.toISOString(),
            serviceIds: selectedServices,
            paymentMethod: "CASH",
        });

        const createdAppointment = response.data;

        if (status !== "PENDING") {
            if (!createdAppointment?.id) {
            throw new Error(
                "O agendamento foi criado, mas a API não retornou seu identificador para atualizar o status.",
            );
            }

            await api.patch(
            `/appointments/${createdAppointment.id}/status`,
            { status },
            );
        }

        toast.success("Agendamento criado com sucesso!");

        onOpenChange(false);
        resetForm();
        onCreated?.();
        } catch (error: unknown) {
        const message =
            typeof error === "object" &&
            error !== null &&
            "response" in error
            ? (
                error as {
                    response?: {
                    data?: {
                        message?: string | string[];
                    };
                    };
                }
                ).response?.data?.message
            : undefined;

        toast.error(
            Array.isArray(message)
            ? message.join(", ")
            : typeof message === "string"
                ? message
                : "Não foi possível criar o agendamento.",
        );
        } finally {
        setSaving(false);
        }
    };

    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen && !saving) {
        resetForm();
        }

        onOpenChange(nextOpen);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
            className="
            flex max-h-[92dvh] w-[calc(100%-1rem)] max-w-2xl
            flex-col gap-0 overflow-hidden rounded-2xl
            border-border bg-background p-0 shadow-2xl
            sm:w-[calc(100%-2rem)]
            "
        >
            {/* Cabeçalho */}
            <DialogHeader className="shrink-0 border-b border-border px-5 py-5 text-left sm:px-7 sm:py-5">
                <DialogTitle className="text-[21px] font-semibold  sm:text-[21px]">
                    Novo agendamento
                </DialogTitle>

                <DialogDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Selecione o cliente, os serviços e o horário.
                </DialogDescription>
            </DialogHeader>

            {/* Etapas */}
            <div className="shrink-0 border-b border-border px-4 py-4 sm:px-7 sm:py-5">
            <AppointmentSteps currentStep={step} />
            </div>

            {/* Conteúdo rolável */}
            <div
            key={step}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7"
            >
            {step === 1 && (
                <AppointmentClientStep
                clients={customers}
                loading={loadingCustomers}
                clientId={clientId}
                customerName={customerName}
                whatsapp={whatsapp}
                onClientChange={handleClientChange}
                onNameChange={setCustomerName}
                onWhatsappChange={setWhatsapp}
                />
            )}

            {step === 2 && (
                <AppointmentServicesStep
                services={services}
                loading={loadingServices}
                selectedServices={selectedServices}
                onToggleService={handleToggleService}
                />
            )}

            {step === 3 && (
                <div className="space-y-7">
                <AppointmentScheduleStep
                    date={date}
                    time={time}
                    weekDays={weekDays}
                    monthLabel={monthLabel}
                    todayKey={todayKey}
                    weekOffset={weekOffset}
                    customerName={customerName}
                    selectedServiceData={selectedServiceData}
                    formattedDuration={formatDuration(totalDuration)}
                    availableTimes={availableTimes}
                    loadingSlots={loadingSlots}
                    onDateChange={handleDateChange}
                    onTimeChange={setTime}
                    onPreviousWeek={() =>
                    setWeekOffset((value) => value - 1)
                    }
                    onNextWeek={() =>
                    setWeekOffset((value) => value + 1)
                    }
                />

                <section className="space-y-5 rounded-xl border border-border bg-card/50 p-4 sm:p-5">
                    <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-foreground">
                        Status do agendamento
                    </h3>

                    <AppointmentStatusSelect
                        value={status}
                        onChange={setStatus}
                        disabled={saving}
                    />
                    </div>

                    <div className="border-t border-border" />

                    <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">
                        Duração total
                    </span>

                    <span className="font-medium text-foreground">
                        {formatDuration(totalDuration)}
                    </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-muted-foreground">
                        Valor total
                    </span>

                    <span className="text-lg font-bold tracking-tight text-foreground">
                        {totalPrice.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                        })}
                    </span>
                    </div>
                </section>
                </div>
            )}
            </div>

            {/* Rodapé */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-background px-5 py-4 sm:px-7 sm:py-5">
            <Button
                type="button"
                className="                        
                    h-11 min-w-0 flex-1
                    border-neutral-700 bg-transparent text-neutral-200
                    text-[14px]
                    hover:bg-neutral-800 hover:text-white
                    sm:flex-none sm:w-15"
                disabled={saving}
                onClick={() => {
                if (step === 1) {
                    handleOpenChange(false);
                } else {
                    setStep((current) => current - 1);
                }
                }}
            >
                {step === 1 ? "Cancelar" : "Voltar"}
            </Button>

            {step < 3 ? (
                <Button
                    className="                        
                        h-11 min-w-0 flex-1
                        font-medium text-white
                        border border-blue-600
                        text-[14px]
                        bg-primary-hover
                        hover:bg-primary
                        hover:border-blue-500
                        disabled:opacity-60
                        sm:flex-none sm:w-45"
                    onClick={handleNext}
                    disabled={saving}
                >
                    Continuar
                </Button>
            ) : (
                <Button
                type="button"
                className="min-w-38 sm:min-w-50 min-h-10 bg-primary hover:bg-primary-hover"
                onClick={handleSubmit}
                disabled={saving || loadingSlots}
                >
                    {saving ? "Salvando..." : "Criar agendamento"}
                </Button>
            )}
            </div>
        </DialogContent>
        </Dialog>
    );
}