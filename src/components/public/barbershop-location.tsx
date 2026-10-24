import { MapPin } from "lucide-react";

interface BarbershopLocationProps {
    address: string | null;
    name: string;
}

export function BarbershopLocation({
    address,
    name,
}: BarbershopLocationProps) {
    if (!address?.trim()) {
        return null;
    }

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

    return (
        <section className="mt-12 sm:mt-16">
            <div className="mb-5 sm:mb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Como chegar
                </h2>

                <p className="mt-1.5 text-[12px] text-neutral-400 sm:text-[14px]">
                    Toque no mapa para abrir no Google Maps.
                </p>
            </div>

            <div className="relative isolate h-70 overflow-hidden rounded-2xl
            border border-neutral-800 bg-[#090909] sm:h-90 lg:h-100">
                <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver localização de ${name} no Google Maps`}
                    className="absolute inset-0 z-10"
                >
                    <span className="sr-only">
                        Abrir localização no Google Maps
                    </span>
                </a>

                <iframe
                    title={`Localização de ${name} no Google Maps`}
                    src={embedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20
                flex justify-center bg-linear-to-t from-black/30 to-transparent p-4 sm:p-6">
                    <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pointer-events-auto inline-flex min-h-11 items-center
                        justify-center gap-2 rounded-full bg-primary px-6 py-1 text-[14px]
                        font-medium text-primary-foreground shadow-xl transition-colors
                        hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-primary focus-visible:ring-offset-2
                        focus-visible:ring-offset-black sm:text-[14px]"
                    >
                        <MapPin size={19} />
                        Ver localização
                    </a>
                </div>
            </div>
        </section>
    );
}