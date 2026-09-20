export interface Service {
    id: string;
    name: string;
    description?: string | null;
    durationMinutes: number;
    price: number;
    active: boolean;
    imageUrl?: string | null;
}