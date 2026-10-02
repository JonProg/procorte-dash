import type {
    PaymentMethod,
    PublicBarbershop,
    PublicService,
} from "@/types/public";

export type VerificationStep =
    | "customer"
    | "code"
    | "confirmation";

export interface ConfirmationPageProps {
    barbershop: PublicBarbershop;
    serviceIds: string[];
    date: string;
    time: string;
}

export interface VerificationSendResponse {
    alreadyVerified: boolean;
    requiresVerification: boolean;
    phone: string;
    verificationId?: string;
    expiresIn?: number;
}

export interface VerificationResponse {
    verified: boolean;
    verificationToken: string;
    customerId: string;
    phone: string;
}

export interface BookingConfirmationStepProps {
    barbershop: PublicBarbershop;
    selectedServices: PublicService[];
    date: string;
    time: string;
    customerName: string;
    customerPhone: string;
    paymentMethod: PaymentMethod | null;
    submitting: boolean;
    totalPrice: number;
    verificationToken: string | null;
    onBack: () => void;
    onNameChange: (value: string) => void;
    onPhoneChange: (value: string) => void;
    onPaymentMethodChange: (
        value: PaymentMethod | null,
    ) => void;
    onSubmit: () => void;
}