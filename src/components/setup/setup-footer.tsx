"use client";

import {
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

import {
    Button,
} from "@/components/ui/button";

interface SetupFooterProps {
    step: 1 | 2 | 3;

    saving: boolean;

    onBack: () => void;
    onNext: () => void;
    onCreate: () => void;
}

export function SetupFooter({
    step,
    saving,
    onBack,
    onNext,
    onCreate,
}: SetupFooterProps) {
    return (
        <div className="flex flex-col-reverse gap-3 border-t border-neutral-900 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            {step > 1 ? (
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onBack}
                    disabled={saving}
                    className="
                        h-11
                        justify-center
                        text-neutral-400
                        hover:bg-neutral-900
                        hover:text-white
                        sm:justify-start
                    "
                >
                    <ArrowLeft size={16} />

                    Voltar
                </Button>
            ) : (
                <div />
            )}

            {step < 3 ? (
                <Button
                    type="button"
                    onClick={onNext}
                    disabled={saving}
                    className="
                        h-11
                        rounded-xl
                        bg-emerald-500
                        px-6
                        font-semibold
                        text-black
                        hover:bg-emerald-400
                    "
                >
                    Continuar

                    <ArrowRight size={16} />
                </Button>
            ) : (
                <Button
                    type="button"
                    onClick={onCreate}
                    disabled={saving}
                    className="
                        h-11
                        rounded-xl
                        bg-emerald-500
                        px-6
                        font-semibold
                        text-black
                        hover:bg-emerald-400
                    "
                >
                    {saving
                        ? "Criando..."
                        : "Criar minha barbearia"}
                </Button>
            )}
        </div>
    );
}