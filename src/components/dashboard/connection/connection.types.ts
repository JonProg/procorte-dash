
export type ConnectionStatus =
    | "CONNECTED"
    | "CONNECTING"
    | "QR_REQUIRED"
    | "DISCONNECTED"
    | "RECONNECTING"
    | "ERROR"
    | "UNKNOWN";

export type ConnectionData = {
    status?: string;
    phone?: string | null;
    connected?: boolean;
    isConnected?: boolean;
    qrCode?: string | null;
    qr?: string | null;
    lastConnectedAt?: string | null;
    instance?: {
        status?: string;
        phone?: string | null;
        connected?: boolean;
        isConnected?: boolean;
        qrCode?: string | null;
        qr?: string | null;
        lastConnectedAt?: string | null;
    } | null;
};

export function getConnectionStatus(
    data: ConnectionData,
): ConnectionStatus {
    const instance = data.instance ?? data;

    if (instance.connected === true || instance.isConnected === true) {
        return "CONNECTED";
    }

    const status = instance.status?.toUpperCase();

    const validStatuses: ConnectionStatus[] = [
        "CONNECTED",
        "CONNECTING",
        "QR_REQUIRED",
        "DISCONNECTED",
        "RECONNECTING",
        "ERROR",
    ];

    if (status && validStatuses.includes(status as ConnectionStatus)) {
        return status as ConnectionStatus;
    }

    return "UNKNOWN";
}

export function getQrValue(data: unknown): string | null {
    if (!data || typeof data !== "object") return null;

    const response = data as Record<string, unknown>;
    const nested = response.instance;

    const candidates = [
        response.qrCode,
        response.qr,
        response.dataUrl,
        response.data,
        ...(nested && typeof nested === "object"
        ? [
            (nested as Record<string, unknown>).qrCode,
            (nested as Record<string, unknown>).qr,
            ]
        : []),
    ];

    return (
        candidates.find(
        (value): value is string =>
            typeof value === "string" &&
            value.startsWith("data:image/"),
        ) ?? null
    );
}

export function getErrorMessage(error: unknown): string {
    const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
    };

    return (
        err.response?.data?.message ??
        err.message ??
        "Ocorreu um erro inesperado."
    );
}

export function formatConnectionDate(
    value?: string | null,
): string {
    if (!value) return "Nenhuma conexão registrada";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Data indisponível";
    }

    return date.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    });
}
