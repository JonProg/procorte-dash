import {
    ArrowRight,
    CheckCircle2,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardFooter,
} from "@/components/ui/card";

export function WelcomeCard() {
    return (
        <Card className="overflow-hidden border border-neutral-800 bg-[#0b0b0b]">
            <CardContent className="flex  justify-between p-5 pdx-6 md:px-8">
                <div className="flex items-start">
                    <div>
                        <p className="mb-2 text-sm text-muted-foreground">
                        Domingo, 13 de setembro
                        </p>

                        <h2 className="text-2xl font-bold md:text-3xl text-white">
                        ⛅ Bom dia, Jonas! 
                        </h2>

                        <p className="mt-1 max-w-lg text-sm leading-6 text-muted-foreground">
                        Aqui está o resumo da sua barbearia hoje.
                        </p>
                    </div>
                </div>

                <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border
                border-emerald-900/50 bg-emerald-950/30 px-5 py-3">
                    <CheckCircle2
                        size={25}
                        className="text-emerald-400"
                    />

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Status
                        </p>

                        <p className="text-sm font-semibold text-white">
                        Agenda livre
                        </p>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="border-t border-neutral-900 p-0">
                <button className="flex w-full items-center justify-between px-5 py-4
                text-[13px] text-muted-foreground transition bg-[#0d0d0d] md:px-7 hover:text-green-500 cursor-pointer">
                Ver agenda completa

                <ArrowRight size={17} />
                </button>
            </CardFooter>
        </Card>
    );
}