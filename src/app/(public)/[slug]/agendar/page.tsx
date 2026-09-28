import {
    notFound,
} from "next/navigation";

import type {
    PublicBarbershop,
} from "@/types/public";

import {
    BookingPageClient,
} from "@/components/public/booking-page-client";

interface BookingPageProps {
    params: Promise<{
        slug: string;
    }>;

    searchParams: Promise<{
        serviceIds?: string;
    }>;
}

export default async function BookingPage({
    params,
    searchParams,
}: BookingPageProps) {
    const { slug } =
        await params;

    const {
        serviceIds,
    } = await searchParams;

    const response =
        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api"}/public/barbershops/${slug}`,
            {
                cache: "no-store",
            },
        );

    if (!response.ok) {
        notFound();
    }

    const barbershop =
        (await response.json()) as PublicBarbershop;

    const initialServiceIds =
        serviceIds
            ?.split(",")
            .filter((id) =>
                barbershop.services.some(
                    (service) =>
                        service.id ===
                        id,
                ),
            ) ?? [];

    const validInitialServiceIds =
        initialServiceIds.length >
        0
            ? initialServiceIds
            : barbershop.services[0]
                    ? [
                            barbershop
                                .services[0]
                                .id,
                        ]
                    : [];

    return (
        <BookingPageClient
            barbershop={
                barbershop
            }
            initialServiceIds={
                validInitialServiceIds
            }
        />
    );
}