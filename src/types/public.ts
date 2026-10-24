export type PaymentMethod =
    | "PIX"
    | "CARD"
    | "CASH";

export interface PublicWorkingDay {
    dayOfWeek: number;
    openingTime: string;
    closingTime: string;
    active: boolean;
}

export interface PublicService {
    id: string;
    name: string;
    description: string | null;
    durationMinutes: number;
    price: string;
    imageUrl: string | null;
}

export interface PublicBarbershop {
    id: string;
    slug: string;
    name: string;
    phone: string;
    address: string | null;
    description: string | null;
    instagramUrl: string | null;
    profileImageUrl: string | null;
    
    breakStart: string | null;
    breakEnd: string | null;
    timezone: string;

    workingDays: PublicWorkingDay[];
    services: PublicService[];
    products: PublicProduct[];
}

export interface AvailabilityResponse {
    date: string;
    timezone: string;

    services: {
        id: string;
        name: string;
        durationMinutes: number;
        price: string;
    }[];

    totalDuration: number;
    totalPrice: string;

    availableSlots: string[];
}

export interface PublicProduct {
    id: string;
    name: string;
    description?: string | null;
    sellingPrice: number;
    stockQuantity: number;
    imageUrl?: string | null;
    inStock: boolean;
}
