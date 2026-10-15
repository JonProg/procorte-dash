export function formatPhone(phone: string) {
    const digits = phone.replace(/\D/g, "");

    if (digits.length === 11) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }

    if (digits.length === 10) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }

    return phone;
}

export function formatCreatedAt(createdAt: string) {
    const created = new Date(createdAt);
    const now = new Date();

    const diffDays = Math.floor(
        (now.getTime() - created.getTime()) /
        (1000 * 60 * 60 * 24),
    );

    if (diffDays <= 0) return "hoje";
    if (diffDays === 1) return "há 1 dia";

    if (diffDays < 30) {
        return `há ${diffDays} dias`;
    }

    const months = Math.floor(diffDays / 30);

    if (months === 1) return "há 1 mês";

    return `há ${months} meses`;
}

export function isNewCustomer(createdAt: string) {
    const created = new Date(createdAt);
    const now = new Date();

    const diffDays =
        (now.getTime() - created.getTime()) /
        (1000 * 60 * 60 * 24);

    return diffDays <= 30;
}

export function getInitial(name: string) {
    return name.trim().charAt(0).toUpperCase();
}