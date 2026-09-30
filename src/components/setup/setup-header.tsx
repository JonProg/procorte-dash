import {
    Store,
} from "lucide-react";

export function SetupHeader() {
    return (
        <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Store size={22} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-white">
                Configure sua barbearia
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
                Leva menos de alguns minutos.
            </p>
        </div>
    );
}