export interface AppointmentService {
    id: string;
    appointmentId: string;
    serviceId: string;
    serviceNameSnapshot: string;
    servicePriceSnapshot: string;
    durationMinutesSnapshot: number;
}

export type AppointmentStatus =
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED";

export type PaymentMethod = "PIX" | "CARD" | "CASH" | null;

export interface Appointment {
    id: string;
    barbershopId: string;
    customerId: string;
    startAt: string;
    endAt: string;
    status: AppointmentStatus;
    paymentMethod: PaymentMethod;
    createdAt: string;

    customer: {
        id: string;
        barbershopId: string;
        name: string;
        phone: string;
        active: boolean;
        createdAt: string;
    };

    services: AppointmentService[];
}

export interface DailyRevenue {
    date: Date;
    revenue: number;
}

export interface FinanceMetricsData {
    completedRevenue: number;
    expectedRevenue: number;
    averageTicket: number;
    completedCount: number;
}

export interface FinanceSummary {
    metrics: FinanceMetricsData;
    dailyRevenue: {
        date: string;
        revenue: number;
    }[];
    recentAppointments: Appointment[];
}