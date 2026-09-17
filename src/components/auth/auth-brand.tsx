import { Scissors } from "lucide-react";

export function AuthBrand() {
    return (
        <div className="absolute left-8 top-8 flex items-center gap-3 sm:left-16 sm:top-16">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#061315] text-emerald-400">
                <Scissors size={22} />
            </div>

            <span className="text-xl font-bold tracking-tight text-black">
                Meu<span className="text-emerald-500">Corte</span>
            </span>
        </div>
    );
}