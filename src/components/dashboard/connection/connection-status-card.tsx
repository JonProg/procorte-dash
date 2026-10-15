
import {
    AlertCircle,
    CheckCircle2,
    Loader2,
    Wifi,
    WifiOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ConnectionStatus,
    formatConnectionDate,
} from "./connection.types";

type Props = {
    status: ConnectionStatus;
    phone: string | null;
    lastConnectedAt: string | null;
};

const statusConfig: Record<
    ConnectionStatus,
    { label: string; className: string; description: string }
> = {
    CONNECTED: {
        label: "Conectado",
        className: "bg-emerald-500 text-black p-4 m-auto",
        description: "Seu WhatsApp está pronto para enviar mensagens.",
    },
    CONNECTING: {
        label: "Conectando",
        className: "bg-blue-100 text-blue-700",
        description: "Estamos iniciando a conexão.",
    },
    QR_REQUIRED: {
        label: "Aguardando leitura",
        className: "bg-amber-100 text-amber-700",
        description: "Leia o QR Code com seu WhatsApp.",
    },
    DISCONNECTED: {
        label: "Desconectado",
        className: "bg-zinc-100 text-zinc-700",
        description: "Conecte seu WhatsApp para ativar as notificações.",
    },
    RECONNECTING: {
        label: "Reconectando",
        className: "bg-blue-100 text-blue-700",
        description: "Tentando restabelecer a conexão.",
    },
    ERROR: {
        label: "Erro na conexão",
        className: "bg-red-100 text-red-700",
        description: "Ocorreu um problema ao conectar o WhatsApp.",
    },
    UNKNOWN: {
        label: "Status desconhecido",
        className: "bg-zinc-100 text-zinc-700",
        description: "Não foi possível identificar o status atual.",
    },
};

export function ConnectionStatusCard({
    status,
    phone,
    lastConnectedAt,
}: Props) {
    const config = statusConfig[status];

    const StatusIcon = status === "CONNECTED"
        ? CheckCircle2
        : status === "CONNECTING" || status === "RECONNECTING"
            ? Loader2
            : status === "ERROR"
            ? AlertCircle
            : status === "DISCONNECTED"
                ? WifiOff
                : Wifi;

    return (
        <Card>
        <CardHeader>
            <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Wifi size={20} />
                    Status da conexão
                </CardTitle>
                <CardDescription>{config.description}</CardDescription>
            </div>

            <Badge className={config.className}>
                {config.label}
            </Badge>
            </div>
        </CardHeader>

        <CardContent className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg border p-4">
            <div className="flex size-11 items-center justify-center rounded-full bg-muted">
                <StatusIcon
                size={22}
                className={
                    status === "CONNECTING" ||
                    status === "RECONNECTING"
                    ? "animate-spin"
                    : ""
                }
                />
            </div>

            <div className="min-w-0">
                <p className="text-sm font-medium">
                {phone || "Nenhum número conectado"}
                </p>
                <p className="text-sm text-muted-foreground">
                Última conexão:{" "}
                {formatConnectionDate(lastConnectedAt)}
                </p>
            </div>
            </div>
        </CardContent>
        </Card>
    );
}
