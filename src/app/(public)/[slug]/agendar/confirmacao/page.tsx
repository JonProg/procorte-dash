import {
    notFound,
} from "next/navigation";

import type {
    PublicBarbershop,
} from "@/types/public";

import {
    ConfirmationPageClient,
} from "@/components/public/confirmation-page-client";

interface ConfirmationPageProps {
    params: Promise<{
        slug: string;
    }>;

    searchParams: Promise<{
        serviceIds?: string;
        date?: string;
        time?: string;
    }>;
}

export default async function ConfirmationPage({
    params,
    searchParams,
}: ConfirmationPageProps) {
    const { slug } =
        await params;

    const {
        serviceIds,
        date,
        time,
    } = await searchParams;

    if (
        !serviceIds ||
        !date ||
        !time
    ) {
        notFound();
    }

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

    const ids =
        serviceIds
            .split(",")
            .filter(Boolean);

    const validServices =
        barbershop.services.filter(
            (service) =>
                ids.includes(
                    service.id,
                ),
        );

    if (
        validServices.length !==
        ids.length
    ) {
        notFound();
    }

    return (
        <ConfirmationPageClient
            barbershop={
                barbershop
            }
            serviceIds={ids}
            date={date}
            time={time}
        />
    );
}