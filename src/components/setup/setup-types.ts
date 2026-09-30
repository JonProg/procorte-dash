export interface WorkingDay {
    dayOfWeek: number;
    openingTime: string;
    closingTime: string;
    active: boolean;
}

export interface SetupFormData {
    name: string;
    phone: string;
    address: string;

    workingDays: WorkingDay[];

    hasBreak: boolean;
    breakStart: string;
    breakEnd: string;

    image: File | null;
    preview: string | null;
}