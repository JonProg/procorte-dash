"use client";

import { Input } from "@/components/ui/input";

interface CustomerFormProps {
    name: string;
    phone: string;
    onNameChange: (value: string) => void;
    onPhoneChange: (value: string) => void;
    showPhone?: boolean;
    phoneDisabled?: boolean;
}

function formatPhone(
    value: string,
) {
    const numbers =
        value.replace(
            /\D/g,
            "",
        ).slice(0, 11);

    if (numbers.length <= 2) {
        return numbers;
    }

    if (numbers.length <= 7) {
        return `(${numbers.slice(
            0,
            2,
        )}) ${numbers.slice(2)}`;
    }

    return `(${numbers.slice(
        0,
        2,
    )}) ${numbers.slice(
        2,
        7,
    )}-${numbers.slice(7)}`;
}

export function CustomerForm({
    name,
    phone,
    onNameChange,
    onPhoneChange,
    showPhone = true,
    phoneDisabled = false,
}: CustomerFormProps) {
    return (
        <section>
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">
                    Seus dados
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                    Precisamos dessas informações para confirmar seu agendamento.
                </p>
            </div>

            <div className="space-y-5">
                <div className="space-y-2">
                    <label
                        htmlFor="customer-name"
                        className="text-sm font-medium text-white"
                    >
                        Nome Completo
                    </label>

                    <Input
                        id="customer-name"
                        value={name}
                        onChange={(
                            event,
                        ) =>
                            onNameChange(
                                event
                                    .target
                                    .value,
                            )
                        }
                        placeholder="Digite seu nome completo"
                        className="
                            h-12
                            rounded-xl
                            border-neutral-900
                            bg-[#090909]
                            text-white
                            placeholder:text-neutral-700
                            focus-visible:border-emerald-500/50
                        "
                    />
                </div>
                {showPhone && (
                    <div className="space-y-2">
                        <label
                            htmlFor="customer-phone"
                            className="text-sm font-medium text-white"
                        >
                            WhatsApp
                        </label>

                        <Input
                            id="customer-phone"
                            inputMode="numeric"
                            disabled={phoneDisabled}
                            value={phone}
                            onChange={(
                                event,
                            ) =>
                                onPhoneChange(
                                    formatPhone(
                                        event.target.value,
                                    ),
                                )
                            }
                            placeholder="(00) 00000-0000"
                            className="
                                h-12
                                rounded-xl
                                border-neutral-900
                                bg-[#090909]
                                text-white
                                placeholder:text-neutral-700
                                focus-visible:border-emerald-500/50
                            "
                        />

                        <p className="text-xs text-neutral-600">
                            Você poderá receber confirmações e lembretes por WhatsApp.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}