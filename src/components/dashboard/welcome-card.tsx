"use client";

import {
    ArrowRight,
    CheckCircle2,
    Sun,
    CloudSun,
    Moon,
} from "lucide-react";

import Link from "next/link";

import {
    Card,
    CardContent,
    CardFooter,
} from "@/components/ui/card";

import { useEffect, useState } from "react";

interface WelcomeCardProps {
    name: string;
}

export function WelcomeCard({
    name,
}: WelcomeCardProps) {
    const [currentDate, setCurrentDate] =
        useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDate(new Date());
        }, 60 * 1000);

        return () => {
            clearInterval(interval);
        };
    }, []);

    const formatter =
        new Intl.DateTimeFormat("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
        });

    const formattedDate =
        formatter.format(currentDate);

    const capitalizedDate =
        formattedDate.charAt(0).toUpperCase() +
        formattedDate.slice(1);

    const hour =
        currentDate.getHours();

    let greeting = "Boa noite";
    let GreetingIcon = Moon;
    let iconColor = "text-blue-400";

    if (hour >= 5 && hour < 12) {
        greeting = "Bom dia";
        GreetingIcon = Sun;
        iconColor = "text-yellow-400";
    } else if (
        hour >= 12 &&
        hour < 18
    ) {
        greeting = "Boa tarde";
        GreetingIcon = CloudSun;
        iconColor = "text-orange-400";
    }

    return (
        <Card className="overflow-hidden border border-neutral-800 bg-[#0b0b0b]">
            <CardContent
                className="
                    flex
                    flex-col
                    gap-5
                    p-5
                    md:flex-row
                    md:items-center
                    md:justify-between
                    md:px-8
                    md:py-6
                "
            >
                {/* Saudação */}
                <div className="min-w-0">
                    <p className="mb-2 text-sm text-muted-foreground">
                        {capitalizedDate}
                    </p>

                    <h2
                        className="
                            flex
                            items-center
                            gap-2
                            text-2xl
                            font-bold
                            leading-tight
                            text-white
                            md:text-3xl
                        "
                    >
                        <GreetingIcon
                            size={26}
                            className={iconColor}
                        />

                        <span>
                            {greeting},{" "}
                            {name}!
                        </span>
                    </h2>

                    <p
                        className="
                            mt-2
                            max-w-lg
                            text-sm
                            leading-6
                            text-muted-foreground
                        "
                    >
                        Aqui está o resumo da sua
                        barbearia hoje.
                    </p>
                </div>

                {/* Status */}
                <div
                    className="
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-emerald-900/50
                        bg-emerald-950/30
                        px-4
                        py-3
                        md:w-auto
                        md:min-w-45
                        md:px-5
                        md:py-4
                    "
                >
                    <CheckCircle2
                        size={24}
                        className="shrink-0 text-emerald-400"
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
                <Link
                    href="/dashboard/appointments"
                    className="
                        flex
                        w-full
                        items-center
                        justify-between
                        bg-[#0d0d0d]
                        px-5
                        py-4
                        text-[13px]
                        text-muted-foreground
                        transition
                        hover:text-green-500
                        md:px-7
                    "
                >
                    Ver agenda completa

                    <ArrowRight size={17} />
                </Link>
            </CardFooter>
        </Card>
    );
}