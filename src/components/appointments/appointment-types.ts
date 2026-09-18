export type AppointmentStatus =
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED";

export type PaymentMethod =
    | "PIX"
    | "CARD"
    | "CASH";

export interface AppointmentService {
    id: string;
    serviceId: string;
    name: string;
    price: number;
    duration: number;
}

export interface Appointment {
    id: string;

    customerName: string;
    customerPhone: string;

    date: string;
    dateKey: string;
    time: string;

    startAt: string;
    endAt: string;

    serviceName: string;
    duration: number;
    price: number;

    status: AppointmentStatus;
    paymentMethod?: PaymentMethod;

    services: AppointmentService[];
}