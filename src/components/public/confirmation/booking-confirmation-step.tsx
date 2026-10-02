"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { BookingSteps } from "../booking-steps";
import { BookingReviewCard } from "../booking-review-card";
import { CustomerForm } from "../customer-form";
import { PaymentMethodSelector } from "../payment-method-selector";

import type {
    BookingConfirmationStepProps,
} from "./confirmation-types";

export function BookingConfirmationStep({
    barbershop,
    selectedServices,
    date,
    time,
    customerName,
    customerPhone,
    paymentMethod,
    submitting,
    totalPrice,
    verificationToken,
    onBack,
    onNameChange,
    onPhoneChange,
    onPaymentMethodChange,
    onSubmit,
}: BookingConfirmationStepProps) {
    return (
        <main className="min-h-screen bg-[#050505] pb-32 text-white">
            <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
                <button
                    type="button"
                    onClick={onBack}
                    className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
                >
                    <ArrowLeft size={18} />
                    Voltar
                </button>

                <BookingSteps step={3} />

                <div className="mt-8">
                    <h1 className="text-2xl font-semibold sm:text-3xl">
                        Confirme seu
                        agendamento
                    </h1>

                    <p className="mt-2 text-sm text-neutral-400">
                        Confira os dados antes
                        de finalizar.
                    </p>
                </div>

                <div className="mt-8 space-y-6">
                    <BookingReviewCard
                        barbershopName={
                            barbershop.name
                        }
                        services={
                            selectedServices
                        }
                        date={date}
                        time={time}
                        timezone={
                            barbershop.timezone
                        }
                    />

                    <CustomerForm
                        name={customerName}
                        phone={customerPhone}
                        onNameChange={
                            onNameChange
                        }
                        onPhoneChange={
                            onPhoneChange
                        }
                        showPhone={false}
                    />

                    <PaymentMethodSelector
                        value={paymentMethod}
                        onChange={
                            onPaymentMethodChange
                        }
                    />

                    <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                        <p className="text-sm leading-6 text-neutral-400">
                            Confira os dados
                            do seu
                            agendamento
                            antes de
                            confirmar.
                        </p>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-800 bg-[#080808]/95 backdrop-blur">
                <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                    <div>
                        <p className="text-xs text-neutral-400">
                            Total
                        </p>

                        <p className="text-lg font-semibold">
                            R${" "}
                            {totalPrice
                                .toFixed(2)
                                .replace(
                                    ".",
                                    ",",
                                )}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onSubmit}
                        disabled={
                            submitting ||
                            !paymentMethod ||
                            customerName.trim()
                                .length <
                                5
                        }
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {submitting
                            ? "Confirmando..."
                            : "Confirmar agendamento"}

                        {!submitting && (
                            <ArrowRight
                                size={18}
                            />
                        )}
                    </button>
                </div>
            </div>
        </main>
    );
}