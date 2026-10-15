export interface Client {
    id: string;
    name: string;
    whatsapp: string;
}

export interface Service {
    id: string;
    name: string;
    durationMinutes: number;
    price: number;
}

export interface AppointmentFormData {
    clientId: string;
    customerName: string;
    whatsapp: string;
    serviceIds: string[];
    date: string;
    time: string;
}