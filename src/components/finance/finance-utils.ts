import type {
    Appointment,
    AppointmentStatus,
    PaymentMethod,
} from "./finance-types";

export function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
}

export function formatDate(date: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
    }).format(new Date(date));
}

export function formatTime(date: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));
}

export function getAppointmentValue(appointment: Appointment) {
    return appointment.services.reduce(
        (total, service) =>
        total + Number(service.servicePriceSnapshot),
        0,
    );
}

export function getServiceNames(appointment: Appointment) {
    return appointment.services
        .map((service) => service.serviceNameSnapshot)
        .join(" + ");
}

export function getStatusLabel(status: AppointmentStatus) {
    switch (status) {
        case "COMPLETED":
        return "Concluído";
        case "CONFIRMED":
        return "Confirmado";
        case "CANCELLED":
        return "Cancelado";
        case "PENDING":
        return "Pendente";
    }
}

export function getPaymentLabel(paymentMethod: PaymentMethod) {
    switch (paymentMethod) {
        case "PIX":
        return "PIX";
        case "CARD":
        return "Cartão";
        case "CASH":
        return "Dinheiro";
        default:
        return "Não informado";
    }
}

export function getStatusClassName(status: AppointmentStatus) {
    switch (status) {
        case "COMPLETED":
        return "border-success/30 bg-success/10 text-success";
        case "CONFIRMED":
        return "border-primary/30 bg-primary/10 text-primary";
        case "CANCELLED":
        return "border-destructive/30 bg-destructive/10 text-destructive";
        case "PENDING":
        return "border-warning/30 bg-warning/10 text-warning";
    }
}


export function getDailyRevenue(appointments: Appointment[]) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - (6 - index));
        return date;
    });

    const revenueByDay = new Map<string, number>();

    for (const day of days) {
        revenueByDay.set(getLocalDateKey(day), 0);
    }

    for (const appointment of appointments) {
        if (appointment.status !== "COMPLETED") continue;

        const appointmentDate = new Date(appointment.startAt);
        const key = getLocalDateKey(appointmentDate);

        if (revenueByDay.has(key)) {
        revenueByDay.set(
            key,
            revenueByDay.get(key)! + getAppointmentValue(appointment),
        );
        }
    }

    return days.map((date) => ({
        date,
        revenue: revenueByDay.get(getLocalDateKey(date)) ?? 0,
    }));
    }

    function getLocalDateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
