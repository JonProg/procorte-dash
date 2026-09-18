const TIMEZONE = "America/Fortaleza";

export interface ApiAppointmentService {
    id: string;
    serviceId: string;
    serviceNameSnapshot: string;
    servicePriceSnapshot: string;
    durationMinutesSnapshot: number;
}

export interface ApiAppointment {
    id: string;
    startAt: string;
    endAt: string;

    status:
        | "PENDING"
        | "CONFIRMED"
        | "CANCELLED"
        | "COMPLETED";

    paymentMethod:
        | "PIX"
        | "CARD"
        | "CASH"
        | null;

    customer: {
        id: string;
        name: string;
        phone: string;
    };

    services: ApiAppointmentService[];
}

export function getDateKey(date: string) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date(date));
}

export function getTodayKey() {
    return getDateKey(new Date().toISOString());
}

export function shiftDateKey(
    dateKey: string,
    days: number
) {
    const [year, month, day] =
        dateKey.split("-").map(Number);

    const date = new Date(
        Date.UTC(
            year,
            month - 1,
            day
        )
    );

    date.setUTCDate(
        date.getUTCDate() + days
    );

    return date
        .toISOString()
        .slice(0, 10);
}

export function formatDate(date: string) {
    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            timeZone: TIMEZONE,
            day: "2-digit",
            month: "2-digit",
        }
    ).format(new Date(date));
}

export function formatTime(date: string) {
    return new Intl.DateTimeFormat(
        "pt-BR",
        {
            timeZone: TIMEZONE,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        }
    ).format(new Date(date));
}