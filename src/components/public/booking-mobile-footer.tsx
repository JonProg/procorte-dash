"use client";

import {
    ArrowRight,
} from "lucide-react";

interface BookingMobileFooterProps {
    price: number;

    duration: number;

    disabled: boolean;

    onContinue: () => void;
}

export function BookingMobileFooter({
    price,
    duration,
    disabled,
    onContinue,
}: BookingMobileFooterProps) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-900 bg-black/95 p-3 backdrop-blur lg:hidden">
            <div className="mx-auto flex max-w-5xl items-center gap-3">
                <div className="min-w-0 flex-1">
                    <p className="text-xs text-neutral-500">
                        {duration} min
                    </p>

                    <p className="text-base font-bold text-emerald-400">
                        {price.toLocaleString(
                            "pt-BR",
                            {
                                style:
                                    "currency",
                                currency:
                                    "BRL",
                            },
                        )}
                    </p>
                </div>

                <button
                    type="button"
                    disabled={disabled}
                    onClick={
                        onContinue
                    }
                    className="
                        flex
                        h-11
                        shrink-0
                        items-center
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
                        disabled:bg-neutral-900
                        disabled:text-neutral-600
                    "
                >
                    Revisar
                    <ArrowRight
                        size={16}
                    />
                </button>
            </div>
        </div>
    );
}