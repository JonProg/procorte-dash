
import Image from "next/image";
import { Loader2, MessageCircle, QrCode } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
    qrCode: string | null;
    loading: boolean;
    connected: boolean;
    refreshing?: boolean;
    onRefresh: () => void;
};

export function ConnectionQRCode({
    qrCode,
    loading,
    connected,
    refreshing = false,
    onRefresh,
}: Props) {
    return (
        <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
            <QrCode size={20} />
            Conectar WhatsApp
            </CardTitle>
            <CardDescription>
            Escaneie o código usando o aplicativo do WhatsApp.
            </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center text-center">
            {connected ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <MessageCircle size={32} />
                </div>
                <p className="font-medium">WhatsApp conectado!</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                Você já pode utilizar os recursos de mensagens do ProCorte.
                </p>
            </div>
            ) : loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                <Loader2 className="animate-spin" size={32} />
                <p className="text-sm text-muted-foreground">
                Carregando QR Code...
                </p>
            </div>
            ) : qrCode ? (
            <div className="space-y-4">
                <div className="rounded-xl border bg-white p-3">
                <Image
                    src={qrCode}
                    alt="QR Code para conectar o WhatsApp"
                    width={224}
                    height={224}
                    unoptimized
                    className="h-56 w-56 object-contain"
                />
                </div>
                <p className="max-w-xs text-sm text-muted-foreground">
                O código pode expirar. Se isso acontecer, solicite uma
                atualização.
                </p>
                <Button
                    variant="outline"
                    onClick={onRefresh}
                    disabled={refreshing || loading}
                    >
                    {refreshing ? "Atualizando..." : "Atualizar QR Code"}
                </Button>
            </div>
            ) : (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                <QrCode size={40} className="text-muted-foreground" />
                <p className="font-medium">QR Code indisponível</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                Inicie a conexão ou tente atualizar o código.
                </p>
                <Button
                    variant="outline"
                    onClick={onRefresh}
                    disabled={refreshing || loading}
                    >
                    Tentar novamente
                </Button>
            </div>
            )}
        </CardContent>
        </Card>
    );
}
