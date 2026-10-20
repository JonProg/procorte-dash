import type {
  PublicBarbershop,
  PublicService,
  PublicProduct,
  PaymentMethod,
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
    onNameChange: (name: string) => void;
    onPhoneChange: (phone: string) => void;
    onPaymentMethodChange: (method: PaymentMethod) => void;
    onSubmit: () => void;

    // Produtos
    products: PublicProduct[];
    selectedProducts: Record<string, number>;
    onProductQuantityChange: (
        productId: string,
        quantity: number,
    ) => void;
}