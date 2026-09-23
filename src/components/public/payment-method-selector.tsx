"use client";

import {
    Banknote,
    CreditCard,
    QrCode,
} from "lucide-react";

import type {
    PaymentMethod,
} from "@/types/public";

interface PaymentMethodSelectorProps {
    value: PaymentMethod | null;

    onChange: (
        value: PaymentMethod,
    ) => void;
}

const paymentMethods: {
    value: PaymentMethod;
    label: string;
    description: string;
    icon: typeof QrCode;
}[] = [
    {
        value: "PIX",
        label: "Pix",
        description:
            "Pagamento no local",
        icon: QrCode,
    },
    {
        value: "CARD",
        label: "Cartão",
        description:
            "Pagamento no local",
        icon: CreditCard,
    },
    {
        value: "CASH",
        label: "Dinheiro",
        description:
            "Pagamento no local",
        icon: Banknote,
    },
];

export function PaymentMethodSelector({
    value,
    onChange,
}: PaymentMethodSelectorProps) {
    return (
        <section>
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">
                    Como você prefere pagar no local?
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                    Escolha a forma de pagamento
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {paymentMethods.map(
                    (method) => {
                        const Icon =
                            method.icon;

                        const selected =
                            value ===
                            method.value;

                        return (
                            <button
                                key={
                                    method.value
                                }
                                type="button"
                                onClick={() =>
                                    onChange(
                                        method.value,
                                    )
                                }
                                className={`
                                    rounded-2xl
                                    border
                                    p-4
                                    text-left
                                    transition
                                    ${
                                        selected
                                            ? "border-emerald-500 bg-emerald-500/5"
                                            : "border-neutral-900 bg-[#090909] hover:border-neutral-800"
                                    }
                                `}
                            >
                                <div
                                    className={`
                                        flex
                                        h-10
                                        w-10
                                        items-center
                                        justify-center
                                        rounded-xl
                                        ${
                                            selected
                                                ? "bg-emerald-500 text-black"
                                                : "bg-neutral-900 text-neutral-500"
                                        }
                                    `}
                                >
                                    <Icon
                                        size={
                                            19
                                        }
                                    />
                                </div>

                                <p className="mt-3 text-sm font-semibold text-white">
                                    {
                                        method.label
                                    }
                                </p>

                                <p className="mt-1 text-xs text-neutral-600">
                                    {
                                        method.description
                                    }
                                </p>
                            </button>
                        );
                    },
                )}
            </div>
        </section>
    );
}