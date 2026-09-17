import { Check } from "lucide-react";

const steps = [
    {
        number: 1,
        title: "Cliente",
    },
    {
        number: 2,
        title: "Serviços",
    },
    {
        number: 3,
        title: "Horário",
    },
];

interface AppointmentStepsProps {
    currentStep: number;
}

export function AppointmentSteps({
    currentStep,
}: AppointmentStepsProps) {
    return (
        <div className="mt-6 flex items-center">
            {steps.map((item, index) => {
                const active = currentStep === item.number;
                const completed =
                    currentStep > item.number;

                return (
                    <div
                        key={item.number}
                        className="flex flex-1 items-center"
                    >
                        <div className="flex items-center gap-2">
                            <div
                                className={`
                                    flex
                                    h-7
                                    w-7
                                    items-center
                                    justify-center
                                    rounded-full
                                    text-xs
                                    font-bold
                                    transition
                                    ${
                                        active || completed
                                            ? "bg-emerald-500 text-black"
                                            : "bg-neutral-900 text-neutral-500"
                                    }
                                `}
                            >
                                {completed ? (
                                    <Check size={14} />
                                ) : (
                                    item.number
                                )}
                            </div>

                            <span
                                className={`
                                    hidden
                                    text-xs
                                    font-medium
                                    sm:block
                                    ${
                                        active
                                            ? "text-white"
                                            : "text-neutral-500"
                                    }
                                `}
                            >
                                {item.title}
                            </span>
                        </div>

                        {index < steps.length - 1 && (
                            <div
                                className={`
                                    mx-3
                                    h-px
                                    flex-1
                                    ${
                                        currentStep >
                                        item.number
                                            ? "bg-emerald-500"
                                            : "bg-neutral-800"
                                    }
                                `}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}