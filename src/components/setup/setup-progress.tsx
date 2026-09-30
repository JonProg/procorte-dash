import {
    Check,
} from "lucide-react";

interface SetupProgressProps {
    step: 1 | 2 | 3;
}

export function SetupProgress({
    step,
}: SetupProgressProps) {
    return (
        <div className="mb-8 flex w-full items-center">
            {[1, 2, 3].map(
                (item, index) => (
                    <div
                        key={item}
                        className="flex min-w-0 flex-1 items-center"
                    >
                        <div
                            className={`
                                flex
                                h-9
                                w-9
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                border
                                text-xs
                                font-semibold
                                transition
                                ${
                                    item <=
                                    step
                                        ? "border-emerald-500 bg-emerald-500 text-black"
                                        : "border-neutral-800 bg-[#0b0b0b] text-neutral-600"
                                }
                            `}
                        >
                            {item < step ? (
                                <Check
                                    size={15}
                                />
                            ) : (
                                item
                            )}
                        </div>

                        {index < 2 && (
                            <div
                                className={`
                                    mx-2
                                    h-px
                                    min-w-0
                                    flex-1
                                    ${
                                        item <
                                        step
                                            ? "bg-emerald-500"
                                            : "bg-neutral-800"
                                    }
                                `}
                            />
                        )}
                    </div>
                ),
            )}
        </div>
    );
}