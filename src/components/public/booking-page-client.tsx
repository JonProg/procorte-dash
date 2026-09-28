"use client";

import {
    ArrowLeft,
    ArrowRight,
    Loader2,
} from "lucide-react";

import {
    useMemo,
    useState,
} from "react";

import {
    useRouter,
} from "next/navigation";

import Link from "next/link";

import type {
    PublicBarbershop,
} from "@/types/public";

import {
    BookingSteps,
} from "./booking-steps";

import {
    BookingServiceSelector,
} from "./booking-service-selector";

import {
    BookingDateSelector,
} from "./booking-date-selector";

import {
    BookingTimeSlots,
} from "./booking-time-slots";

import {
    BookingSummary,
} from "./booking-summary";

import {
    BookingMobileFooter,
} from "./booking-mobile-footer";

import {
    useBookingAvailability,
} from "@/hooks/use-booking-availability";

interface BookingPageClientProps {
    barbershop: PublicBarbershop;
    initialServiceIds: string[];
}

type BookingStage = | "services" | "schedule";

function getTodayKey( timezone: string ) {
    return new Intl.DateTimeFormat(
        "en-CA",
        {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        },
    ).format(new Date());
}

export function BookingPageClient({
    barbershop,
    initialServiceIds,
}: BookingPageClientProps) {
    const router = useRouter();

    const [bookingStage, setBookingStage] =
        useState<BookingStage>(
        "services",
        );

    const [
        selectedServiceIds,
        setSelectedServiceIds,
    ] = useState<string[]>(
        initialServiceIds,
    );

    const [
        selectedDate,
        setSelectedDate,
    ] = useState(
        getTodayKey(
        barbershop.timezone,
        ),
    );

    const [
        selectedTime,
        setSelectedTime,
    ] = useState<string | null>(
        null,
    );

    const [isContinuing, setIsContinuing] =
        useState(false);

    const {
        availability,
        loading,
        error,
    } = useBookingAvailability({
        slug: barbershop.slug,
        date: selectedDate,
        serviceIds:
        selectedServiceIds,
    });

    const selectedServices =
        useMemo(
        () =>
            barbershop.services.filter(
            (service) =>
                selectedServiceIds.includes(
                service.id,
                ),
            ),
        [
            barbershop.services,
            selectedServiceIds,
        ],
        );

    const totalDuration =
        selectedServices.reduce(
        (total, service) =>
            total +
            service.durationMinutes,
        0,
        );

    const totalPrice =
        selectedServices.reduce(
        (total, service) =>
            total +
            Number(service.price),
        0,
        );

    function handleServicesChange(
        serviceIds: string[],
    ) {
        setSelectedServiceIds(
        serviceIds,
        );

        setSelectedTime(null);
    }

    function handleDateChange(
        date: string,
    ) {
        setSelectedDate(date);
        setSelectedTime(null);
    }

    function handleTimeChange(
        time: string,
    ) {
        setSelectedTime(time);
    }

    function handleGoToSchedule() {
        if (
        selectedServiceIds.length ===
        0
        ) {
        return;
        }

        setSelectedTime(null);
        setBookingStage("schedule");
    }

    function handleBackToServices() {
        setBookingStage("services");
    }


    function handleContinue() {
        if (
            !selectedDate ||
            !selectedTime ||
            selectedServiceIds.length === 0 ||
            isContinuing
        ) {
            return;
        }

        setIsContinuing(true);

        const params =
            new URLSearchParams();

        params.set(
            "serviceIds",
            selectedServiceIds.join(","),
        );

        params.set(
            "date",
            selectedDate,
        );

        params.set(
            "time",
            selectedTime,
        );

        router.push(
            `/${barbershop.slug}/agendar/confirmacao?${params.toString()}`,
        );
    }

    const canGoToSchedule =
        selectedServiceIds.length > 0;

    const canContinue =
        selectedServiceIds.length > 0 &&
        Boolean(selectedDate) &&
        Boolean(selectedTime);

    return (
        <div className="min-h-screen bg-black text-white">
        {/* Header */}
        <header className="border-b border-neutral-900">
            <div className="mx-auto max-w-4xl px-4 py-4">
            <Link
                href={`/${barbershop.slug}`}
                className="
                inline-flex
                items-center
                gap-2
                text-sm
                text-neutral-500
                transition
                hover:text-white
                "
            >
                <ArrowLeft size={16} />

                <span>
                {barbershop.name}
                </span>
            </Link>
            </div>
        </header>

        {/* Steps */}
        <BookingSteps step={1} />

        <main className="mx-auto max-w-5xl px-4 pb-32 pt-6 sm:pt-8">
            {/*
            * ==================================================
            * SERVIÇOS
            * ==================================================
            */}
            {bookingStage === "services" && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="space-y-6">
                <BookingServiceSelector
                    services={
                        barbershop.services
                    }
                    selectedServiceIds={
                        selectedServiceIds
                    }
                    onChange={
                        handleServicesChange
                    }
                />

                {/* CTA */}
                <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-medium text-white">
                        {selectedServices.length ===
                        0
                            ? "Selecione pelo menos um serviço"
                            : `${selectedServices.length} serviço${
                                selectedServices.length >
                                1
                                ? "s"
                                : ""
                            } selecionado${
                                selectedServices.length >
                                1
                                ? "s"
                                : ""
                            }`}
                        </p>

                        <p className="mt-1 text-xs text-neutral-500">
                        Depois escolha a data e o
                        horário disponíveis.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={
                        handleGoToSchedule
                        }
                        disabled={
                        !canGoToSchedule
                        }
                        className="
                        inline-flex
                        h-12
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-emerald-500
                        px-5
                        text-sm
                        font-semibold
                        text-black
                        transition
                        hover:bg-emerald-400
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        "
                    >
                        Escolher data e horário

                        <ArrowRight size={18} />
                    </button>
                    </div>
                </div>
                </div>

                {/* Resumo */}
                <aside className="hidden lg:block lg:sticky lg:top-6 lg:self-start">
                <BookingSummary
                    services={
                    barbershop.services
                    }
                    selectedServiceIds={
                    selectedServiceIds
                    }
                    selectedDate=""
                    selectedTime={null}
                    onContinue={
                    handleGoToSchedule
                    }
                />
                </aside>
            </div>
            )}

            {/*
            * ==================================================
            * DATA + HORÁRIO
            * ==================================================
            */}
            {bookingStage === "schedule" && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="space-y-8">
                {/* Voltar para serviços */}
                <button
                    type="button"
                    onClick={
                    handleBackToServices
                    }
                    className="
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-neutral-500
                    transition
                    hover:text-white
                    "
                >
                    <ArrowLeft size={16} />

                    Voltar para serviços
                </button>

                {/* Data */}
                <BookingDateSelector
                    timezone={
                    barbershop.timezone
                    }
                    workingDays={
                    barbershop.workingDays
                    }
                    selectedDate={
                    selectedDate
                    }
                    onChange={
                    handleDateChange
                    }
                />

                {/* Horários */}
                <BookingTimeSlots
                    slots={
                    availability?.availableSlots ??
                    []
                    }
                    selectedTime={
                    selectedTime
                    }
                    onChange={
                    handleTimeChange
                    }
                    loading={loading}
                    error={error}
                />

                {/* CTA desktop */}
                <div className="rounded-2xl border border-neutral-900 bg-[#090909] p-5 lg:hidden">
                    <button
                    type="button"
                    onClick={handleContinue}
                    disabled={!canContinue || isContinuing}
                    className="
                        inline-flex
                        h-12
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-emerald-500
                        px-5
                        text-sm
                        font-semibold
                        text-black
                        transition
                        hover:bg-emerald-400
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                    "
                    >
                        {isContinuing ? (
                            <>
                                <Loader2
                                    size={18}
                                    className="animate-spin"
                                />
                                Carregando...
                            </>
                        ) : (
                            <>
                                Revisar agendamento
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </div>
                </div>

                {/* Resumo desktop */}
                <aside className="hidden lg:block lg:sticky lg:top-6 lg:self-start">
                <BookingSummary
                    services={
                    barbershop.services
                    }
                    selectedServiceIds={
                    selectedServiceIds
                    }
                    selectedDate={
                    selectedDate
                    }
                    selectedTime={
                    selectedTime
                    }
                    onContinue={
                    handleContinue
                    }
                />
                </aside>
            </div>
            )}
        </main>

        {/* Mobile footer */}
        {bookingStage === "schedule" && (
            <BookingMobileFooter
            price={totalPrice}
            duration={totalDuration}
            disabled={!canContinue}
            onContinue={
                handleContinue
            }
            />
        )}
        </div>
    );
}