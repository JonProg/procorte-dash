import type { WorkingDay } from "./setup-types";

export const DAYS = [
    {
        dayOfWeek: 0,
        label: "Domingo",
        short: "Dom",
    },
    {
        dayOfWeek: 1,
        label: "Segunda",
        short: "Seg",
    },
    {
        dayOfWeek: 2,
        label: "Terça",
        short: "Ter",
    },
    {
        dayOfWeek: 3,
        label: "Quarta",
        short: "Qua",
    },
    {
        dayOfWeek: 4,
        label: "Quinta",
        short: "Qui",
    },
    {
        dayOfWeek: 5,
        label: "Sexta",
        short: "Sex",
    },
    {
        dayOfWeek: 6,
        label: "Sábado",
        short: "Sáb",
    },
];

export const DEFAULT_WORKING_DAYS: WorkingDay[] =
    DAYS.map((day) => ({
        dayOfWeek:
            day.dayOfWeek,

        openingTime: "08:00",

        closingTime: "18:00",

        active:
            day.dayOfWeek >= 1 &&
            day.dayOfWeek <= 6,
    }));