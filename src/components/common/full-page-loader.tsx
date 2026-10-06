import { Loader2 } from "lucide-react";

export function FullPageLoader() {
    return ( <div className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div className="flex flex-col items-center gap-3"> 
                <Loader2
                    className="animate-spin text-emerald-500"
                    size={28}
                />

                <span className="text-sm text-neutral-500">
                    Carregando...
                </span>
            </div>
        </div>
    );
}
