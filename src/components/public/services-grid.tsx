import type { PublicService } from "@/types/public";
import { PublicServiceCard } from "./service-card";

interface ServicesGridProps {
    services: PublicService[];
    slug: string;
}

export function ServicesGrid({
    services,
    slug,
}: ServicesGridProps) {
    if (services.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-neutral-900 bg-[#090909] px-6 py-12 text-center">
                <p className="text-sm font-medium text-white">
                    Nenhum serviço disponível
                </p>

                <p className="mt-1 text-xs text-neutral-600">
                    Tente novamente mais tarde.
                </p>
            </div>
        );
    }

    return (
        <div
            className="
                mx-auto grid w-full min-w-0
                grid-cols-2 items-stretch gap-3
                sm:grid-cols-2 sm:gap-5
                lg:grid-cols-4 lg:gap-5
            "
        >
            {services.map((service) => (
                <PublicServiceCard
                    key={service.id}
                    service={service}
                    slug={slug}
                />
            ))}
        </div>
    );
}