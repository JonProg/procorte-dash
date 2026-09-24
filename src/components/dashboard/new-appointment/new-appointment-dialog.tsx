"use client";

import { useEffect, useMemo, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { AppointmentSteps } from "./appointment-steps";

import { AppointmentClientStep } from "./appointment-client-step";

import { AppointmentServicesStep } from "./appointment-services-step";

import { AppointmentScheduleStep } from "./appointment-schedule-step";

import { services } from "./appointment-types";
import { AppointmentStatus } from "@/components/appointments/appointment-types";
import { AppointmentStatusSelect } from "@/components/appointments/appointment-status-select";

interface NewAppointmentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

/* -------------------------------------------------
 * Helpers de data
 * ------------------------------------------------- */

function formatDateKey(date: Date) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getStartOfWeek(date: Date) {
    const result = new Date(date);

    result.setDate(
        result.getDate() - result.getDay()
    );

    result.setHours(0, 0, 0, 0);

    return result;
}

function addDays(
    date: Date,
    days: number
) {
    const result = new Date(date);

    result.setDate(
        result.getDate() + days
    );

    return result;
}

/* -------------------------------------------------
 * Component
 * ------------------------------------------------- */

export function NewAppointmentDialog({
    open,
    onOpenChange,
}: NewAppointmentDialogProps) {
    /* ---------------------------------------------
     * Step
     * --------------------------------------------- */

    const [step, setStep] = useState(1);

    /* ---------------------------------------------
     * Cliente
     * --------------------------------------------- */

    const [clientId, setClientId] = useState("");

    const [customerName, setCustomerName] =
        useState("");

    const [whatsapp, setWhatsapp] =
        useState("");

    /* ---------------------------------------------
     * Serviços
     * --------------------------------------------- */

    const [selectedServices, setSelectedServices] =
        useState<string[]>([]);
    
    const [status, setStatus] = useState<AppointmentStatus>("PENDING");

    /* ---------------------------------------------
     * Horário
     * --------------------------------------------- */

    const [date, setDate] = useState("");

    const [time, setTime] = useState("");

    const [weekOffset, setWeekOffset] =
        useState(0);

    /* ---------------------------------------------
     * Reset ao fechar
     * --------------------------------------------- */

    useEffect(() => {
        if (!open) {
            const timeout = setTimeout(() => {
                setStep(1);

                setClientId("");
                setCustomerName("");
                setWhatsapp("");

                setSelectedServices([]);
                setStatus("PENDING");

                setDate("");
                setTime("");

                setWeekOffset(0);
            }, 200);

            return () => clearTimeout(timeout);
        }
    }, [open]);

    /* ---------------------------------------------
     * Serviços selecionados
     * --------------------------------------------- */

    const selectedServiceData = useMemo(() => {
        return services.filter((service) =>
            selectedServices.includes(service.id)
        );
    }, [selectedServices]);

    /* ---------------------------------------------
     * Duração total
     * --------------------------------------------- */

    const totalDuration = useMemo(() => {
        return selectedServiceData.reduce(
            (total, service) =>
                total +
                service.durationMinutes,
            0
        );
    }, [selectedServiceData]);

    const formattedDuration = useMemo(() => {
        const hours = Math.floor(
            totalDuration / 60
        );

        const minutes =
            totalDuration % 60;

        if (hours === 0) {
            return `${minutes}min`;
        }

        if (minutes === 0) {
            return `${hours}h`;
        }

        return `${hours}h ${minutes}min`;
    }, [totalDuration]);

    /* ---------------------------------------------
     * Calendário
     * --------------------------------------------- */

    const today = new Date();

    const currentWeekStart = useMemo(() => {
        const start = getStartOfWeek(
            new Date()
        );

        start.setDate(
            start.getDate() +
                weekOffset * 7
        );

        return start;
    }, [weekOffset]);

    const weekDays = useMemo(() => {
        return Array.from(
            { length: 7 },
            (_, index) =>
                addDays(
                    currentWeekStart,
                    index
                )
        );
    }, [currentWeekStart]);

    const todayKey =
        formatDateKey(today);

    const weekEnd = weekDays[6];

    const weekLabel = `${String(
        currentWeekStart.getDate()
    ).padStart(2, "0")}/${String(
        currentWeekStart.getMonth() + 1
    ).padStart(2, "0")} a ${String(
        weekEnd.getDate()
    ).padStart(2, "0")}/${String(
        weekEnd.getMonth() + 1
    ).padStart(2, "0")}`;

    const monthLabel =
        currentWeekStart.getMonth() ===
        weekEnd.getMonth()
            ? currentWeekStart.toLocaleDateString(
                "pt-BR",
                {
                    month: "long",
                    year: "numeric",
                }
            )
        : `${currentWeekStart.toLocaleDateString(
                "pt-BR",
                {
                    month: "long",
                }
            )} / ${weekEnd.toLocaleDateString(
                "pt-BR",
                {
                    month: "long",
                }
            )}`;

    /* ---------------------------------------------
     * Cliente
     * --------------------------------------------- */

    function handleClientChange(
        id: string,
        name: string,
        phone: string
    ) {
        setClientId(id);

        setCustomerName(name);

        setWhatsapp(phone);
    }

    /* ---------------------------------------------
     * Serviços
     * --------------------------------------------- */

    function toggleService(
        serviceId: string
    ) {
        setSelectedServices((current) => {
            if (
                current.includes(serviceId)
            ) {
                return current.filter(
                    (id) =>
                        id !== serviceId
                );
            }

            return [
                ...current,
                serviceId,
            ];
        });
    }

    /* ---------------------------------------------
     * Data
     * --------------------------------------------- */

    function handleDateChange(
        newDate: string
    ) {
        setDate(newDate);

        // Quando troca a data,
        // o horário anterior deixa de valer.
        setTime("");
    }

    /* ---------------------------------------------
     * Navegação
     * --------------------------------------------- */

    function handleNext() {
        if (step === 1) {
            if (
                !customerName.trim() ||
                !whatsapp.trim()
            ) {
                return;
            }

            setStep(2);

            return;
        }

        if (step === 2) {
            if (
                selectedServices.length ===
                0
            ) {
                return;
            }

            setStep(3);
        }
    }

    function handleBack() {
        if (step > 1) {
            setStep(
                (current) =>
                    current - 1
            );
        }
    }

    /* ---------------------------------------------
     * Criar agendamento
     * --------------------------------------------- */

    function handleSubmit() {
        if (!date || !time) {
            return;
        }

        const data = {
            clientId,
            customerName,
            whatsapp,
            serviceIds:
                selectedServices,
            date,
            time,
            status,
        };

        console.log(
            "Novo agendamento:",
            data
        );

        onOpenChange(false);
    }

    /* ---------------------------------------------
     * Render
     * --------------------------------------------- */

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent
                className="
                    w-[calc(100%-2rem)]
                    max-w-130
                    sm:max-w-130
                    border-neutral-800
                    bg-[#090909]
                    p-0
                    text-white
                    shadow-2xl
                "
            >
                {/* --------------------------------
                 * Header
                 * -------------------------------- */}

                <div className="px-6 pt-6">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">
                            Novo agendamento
                        </DialogTitle>

                        <DialogDescription className="text-sm text-neutral-400">
                            Crie um novo horário para um cliente.
                        </DialogDescription>
                    </DialogHeader>

                    <AppointmentSteps
                        currentStep={step}
                    />
                </div>

                {/* --------------------------------
                 * Conteúdo
                 * -------------------------------- */}

                <div className="max-h-[55vh] overflow-y-auto px-3 py-3">
                    {/* STEP 1 */}
                    {step === 1 && (
                        <AppointmentClientStep
                            clientId={clientId}
                            customerName={
                                customerName
                            }
                            whatsapp={whatsapp}
                            onClientChange={
                                handleClientChange
                            }
                            onNameChange={
                                setCustomerName
                            }
                            onWhatsappChange={
                                setWhatsapp
                            }
                        />
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <AppointmentServicesStep
                            selectedServices={
                                selectedServices
                            }
                            onToggleService={
                                toggleService
                            }
                        />
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <><AppointmentScheduleStep
                            date={date}
                            time={time}
                            weekDays={weekDays}
                            monthLabel={monthLabel}
                            weekLabel={weekLabel}
                            todayKey={todayKey}
                            weekOffset={weekOffset}
                            customerName={customerName}
                            selectedServiceData={selectedServiceData}
                            formattedDuration={formattedDuration}
                            onDateChange={handleDateChange}
                            onTimeChange={setTime}
                            onPreviousWeek={() => setWeekOffset(
                                (current) => current -
                                    1
                            )}
                            onNextWeek={() => setWeekOffset(
                                (current) => current +
                                    1
                            )} />
                            <div className="mt-4 rounded-xl border border-neutral-800 bg-[#0d0d0d] p-4">
                                <div className="mb-3">
                                    <p className="text-sm font-medium text-white">
                                    Status do agendamento
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-500">
                                    Escolha como este agendamento deve começar.
                                    </p>
                                </div>

                                <AppointmentStatusSelect
                                    value={status}
                                    onChange={setStatus}
                                />
                            </div>
                            </>
                        
                    )}
                </div>

                {/* --------------------------------
                 * Footer
                 * -------------------------------- */}

                <DialogFooter
                    className="
                        border-t
                        border-neutral-800
                        bg-[#171616]
                        px-6
                        py-3
                    "
                >
                    <div className="flex w-full items-center justify-between gap-3">
                        {/* Voltar / Cancelar */}
                        {step > 1 ? (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={
                                    handleBack
                                }
                                className="
                                    px-4
                                    text-[14px]
                                    font-medium
                                    text-white
                                    hover:bg-neutral-900
                                    hover:text-white
                                    hover:cursor-pointer
                                "
                            >
                                <ChevronLeft
                                    size={16}
                                />

                                Voltar
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() =>
                                    onOpenChange(
                                        false
                                    )
                                }
                                className="
                                    px-4
                                    text-[14px]
                                    font-medium
                                    text-white/50
                                    hover:bg-neutral-900
                                    hover:text-white
                                    hover:cursor-pointer
                                "
                            >
                                Cancelar
                            </Button>
                        )}

                        {/* Próximo / Criar */}
                        {step < 3 ? (
                            <Button
                                type="button"
                                onClick={
                                    handleNext
                                }
                                disabled={
                                    (step ===
                                        1 &&
                                        (!customerName.trim() ||
                                            !whatsapp.trim())) ||
                                    (step ===
                                        2 &&
                                        selectedServices.length ===
                                            0)
                                }
                                className="
                                    bg-emerald-500
                                    px-6
                                    py-5
                                    text-[14px]
                                    font-semibold
                                    text-black
                                    hover:bg-emerald-400
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                "
                            >
                                Próximo

                                <ChevronRight
                                    size={16}
                                />
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                onClick={
                                    handleSubmit
                                }
                                disabled={
                                    !date ||
                                    !time
                                }
                                className="
                                    bg-emerald-500
                                    px-6
                                    py-5
                                    text-[14px]
                                    font-semibold
                                    text-black
                                    hover:bg-emerald-400
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                "
                            >
                                Criar agendamento
                            </Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}