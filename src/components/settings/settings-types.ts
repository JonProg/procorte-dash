export interface WorkingDay {
    id?: string;
    dayOfWeek: number;
    openingTime: string;
    closingTime: string;
    active: boolean;
}

export interface BarbershopSettings {
    id: string;
    name: string;
    phone: string;
    address?: string | null;
    breakStart?: string | null;
    breakEnd?: string | null;
    description?: string | null;
    instagramUrl?: string | null;
    timezone?: string;
    profileImageUrl?: string | null;
    workingDays: WorkingDay[];
}