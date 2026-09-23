import { Check } from "lucide-react";

interface BookingStepsProps {
    step: 1 | 2 | 3;
}

const steps = [
    {
        number: 1,
        label: "Serviços e horário",
    },
    {
        number: 2,
        label: "WhatsApp",
    },
    {
        number: 3,
        label: "Confirmação",
    },
];

export function BookingSteps({
    step,
}: BookingStepsProps) {
    return (
        <div className="border-b border-neutral-900">
        <div className="mx-auto flex max-w-4xl items-center px-4 py-6 sm:px-6">
            {steps.map((item, index) => {
            const completed = step > item.number;
            const active = step === item.number;

            return (
                <div
                key={item.number}
                className="flex min-w-0 flex-1 items-center"
                >
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <div
                    className={[
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                        completed || active
                        ? "bg-emerald-500 text-black"
                        : "bg-neutral-900 text-neutral-500",
                    ].join(" ")}
                    >
                    {completed ? (
                        <Check size={17} />
                    ) : (
                        item.number
                    )}
                    </div>

                    <span
                    className={[
                        "truncate text-xs font-medium sm:text-sm",
                        completed || active
                        ? "text-white"
                        : "text-neutral-600",
                    ].join(" ")}
                    >
                    {item.label}
                    </span>
                </div>

                {index < steps.length - 1 && (
                    <div
                    className={[
                        "mx-3 h-px flex-1 sm:mx-6",
                        step > item.number
                        ? "bg-emerald-500"
                        : "bg-neutral-800",
                    ].join(" ")}
                    />
                )}
                </div>
            );
            })}
        </div>
        </div>
    );
}