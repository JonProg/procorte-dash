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

export const clients: Client[] = [
    {
        id: "1",
        name: "Carlos Eduardo",
        whatsapp: "(83) 99999-1111",
    },
    {
        id: "2",
        name: "Mateus Silva",
        whatsapp: "(83) 98888-2222",
    },
    {
        id: "3",
        name: "João Victor",
        whatsapp: "(83) 97777-3333",
    },
];

export const services: Service[] = [
    {
        id: "1",
        name: "Corte Degradê",
        durationMinutes: 45,
        price: 35,
    },
    {
        id: "2",
        name: "Corte + Barba",
        durationMinutes: 60,
        price: 55,
    },
    {
        id: "3",
        name: "Barba",
        durationMinutes: 30,
        price: 25,
    },
    {
        id: "4",
        name: "Corte Social",
        durationMinutes: 45,
        price: 30,
    },
];

export const availableTimes = [
    "09:00",
    "10:05",
    "11:10",
    "12:15",
    "13:20",
    "14:00",
    "14:25",
    "15:30",
    "16:35",
];