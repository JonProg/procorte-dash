"use client";

import { Check, UserRound, Scissors, CalendarClock } from "lucide-react";

const steps = [
    { number: 1, title: "Cliente", icon: UserRound },
    { number: 2, title: "Serviços", icon: Scissors },
    { number: 3, title: "Horário", icon: CalendarClock },
];

interface AppointmentStepsProps {
    currentStep: number;
}

export function AppointmentSteps({
    currentStep,
}: AppointmentStepsProps) {
    return (
        <nav aria-label="Etapas do agendamento" className="mt-6">
            <div className="flex items-center">
                {steps.map((step, index) => {
                    const active = currentStep === step.number;
                    const completed = currentStep > step.number;
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.number}
                            className="flex min-w-0 flex-1 items-center last:flex-none"
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <div
                                    className={[
                                        "flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200",
                                        active
                                            ? "border-emerald-400 bg-emerald-400 text-black shadow-[0_0_18px_rgba(52,211,153,0.12)]"
                                            : completed
                                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                                            : "border-white/8 bg-white/3 text-neutral-500",
                                    ].join(" ")}
                                >
                                    {completed ? (
                                        <Check size={17} strokeWidth={2.5} />
                                    ) : (
                                        <Icon size={16} />
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <p
                                        className={[
                                            "truncate text-xs font-semibold sm:text-sm",
                                            active
                                                ? "text-white"
                                                : completed
                                                ? "text-emerald-400"
                                                : "text-neutral-500",
                                        ].join(" ")}
                                    >
                                        {step.title}
                                    </p>

                                    <p className="mt-0.5 hidden text-[10px] text-neutral-500 sm:block">
                                        Etapa {step.number}
                                    </p>
                                </div>
                            </div>

                            {index < steps.length - 1 && (
                                <div
                                    className={[
                                        "mx-3 h-px min-w-3 flex-1 transition-colors sm:mx-4",
                                        completed
                                            ? "bg-emerald-500/70"
                                            : "bg-white/8",
                                    ].join(" ")}
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/6">
                <div
                    className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${(currentStep / steps.length) * 100}%` }}
                />
            </div>
        </nav>
    );
}
