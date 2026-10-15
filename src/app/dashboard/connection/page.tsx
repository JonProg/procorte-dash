
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { ConnectionStatusCard } from "@/components/dashboard/connection/connection-status-card";
import { ConnectionQRCode } from "@/components/dashboard/connection/connection-qrcode";
import { ConnectionInstructions } from "@/components/dashboard/connection/connection-instructions";
import { ConnectionActions } from "@/components/dashboard/connection/connection-actions";

import {
    ConnectionData,
    ConnectionStatus,
    getConnectionStatus,
    getErrorMessage,
    getQrValue,
} from "@/components/dashboard/connection/connection.types";

import { X, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { DashboardPage } from "@/components/dashboard/dashboard-page";

const POLLING_INTERVAL = 3000;

export default function ConnectionPage() {
    const [status, setStatus] = useState<ConnectionStatus>("UNKNOWN");
    const [phone, setPhone] = useState<string | null>(null);
    const [qrCode, setQrCode] = useState<string | null>(null);
    const [lastConnectedAt, setLastConnectedAt] = useState<string | null>(null);
    const [disconnectDialogOpen, setDisconnectDialogOpen] = useState(false);

    const [loading, setLoading] = useState(true);
    const [connecting, setConnecting] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [disconnecting, setDisconnecting] = useState(false);
    const [qrLoading] = useState(false);

    const connected = status === "CONNECTED";

    // Evita verificações concorrentes e notificações repetidas.
    const pollingRef = useRef(false);
    const previousStatusRef = useRef<ConnectionStatus>("UNKNOWN");
    const mountedRef = useRef(false);

    const applyConnection = useCallback((data: ConnectionData) => {
        const instance = data.instance ?? data;
        const nextStatus = getConnectionStatus(data);

        setStatus(nextStatus);
        setPhone(instance.phone ?? null);
        setLastConnectedAt(instance.lastConnectedAt ?? null);

        const embeddedQr = getQrValue({
            qrCode: instance.qrCode,
            qr: instance.qr,
        });

        if (nextStatus === "CONNECTED") {
            setQrCode(null);
        } else if (embeddedQr) {
            setQrCode(embeddedQr);
        }

        return nextStatus;
    }, []);

    const loadConnection = useCallback(async () => {
        const response = await api.get("/whatsapp/connection");
        const data = response.data as ConnectionData;

        applyConnection(data);

        return data;
    }, [applyConnection]);

    const loadQrCode = useCallback(async (showError = false) => {
        try {
        const response = await api.get("/whatsapp/connection/qr");
        const qr = getQrValue(response.data);

        if (!mountedRef.current) return qr;

        setQrCode(qr);

        if (!qr && showError) {
            toast.info("O QR Code ainda está sendo gerado.");
        }

        return qr;
        } catch (error) {
        if (showError) {
            toast.error(getErrorMessage(error));
        }

        return null;
        }
    }, []);

    // Verifica o status e procura o QR Code quando necessário.
    const checkConnection = useCallback(async () => {
        if (pollingRef.current || !mountedRef.current) return;

        pollingRef.current = true;

        try {
        const data = await loadConnection();

        if (!mountedRef.current) return;

        const nextStatus = getConnectionStatus(data);
        const previousStatus = previousStatusRef.current;

        previousStatusRef.current = nextStatus;

        if (
            nextStatus === "CONNECTED" &&
            previousStatus !== "CONNECTED"
        ) {
            toast.success("WhatsApp conectado com sucesso!");
        }

        if (
            nextStatus === "QR_REQUIRED" ||
            nextStatus === "CONNECTING"
        ) {
            await loadQrCode();
        } else if (
            nextStatus === "DISCONNECTED" ||
            nextStatus === "ERROR"
        ) {
            setQrCode(null);
        }
        } catch (error) {
        // Uma falha temporária de rede não deve gerar toasts a cada 2 segundos.
        console.error("Erro ao verificar conexão do WhatsApp:", error);
        } finally {
            pollingRef.current = false;
        }
    }, [loadConnection, loadQrCode]);

    // Inicializa a página e mantém o status atualizado automaticamente.
    useEffect(() => {
        mountedRef.current = true;

        async function initialize() {
        try {
            const data = await loadConnection();

            if (!mountedRef.current) return;

            const nextStatus = getConnectionStatus(data);
            previousStatusRef.current = nextStatus;

            if (
            nextStatus === "QR_REQUIRED" ||
            nextStatus === "CONNECTING"
            ) {
            await loadQrCode();
            }
        } catch (error) {
            if (mountedRef.current) {
            console.error("Erro ao carregar conexão:", error);
            setStatus("UNKNOWN");
            toast.error("Não foi possível carregar a conexão.");
            }
        } finally {
            if (mountedRef.current) {
            setLoading(false);
            }
        }
        }

        void initialize();

        const interval = window.setInterval(() => {
        void checkConnection();
        }, POLLING_INTERVAL);

        return () => {
        mountedRef.current = false;
        window.clearInterval(interval);
        };
    }, [loadConnection, loadQrCode, checkConnection]);

    async function handleConnect() {
        setConnecting(true);

        try {
        await api.post("/whatsapp/connection/connect");

        toast.success("Conexão iniciada. Aguardando o QR Code...");

        await checkConnection();
        } catch (error) {
        toast.error(getErrorMessage(error));
        } finally {
        setConnecting(false);
        }
    }

    async function handleRefresh() {
        setRefreshing(true);

        try {
        await api.post("/whatsapp/connection/refresh");

        await checkConnection();

        // Se o QR ainda não apareceu, tenta obtê-lo novamente.
        if (!connected) {
            await loadQrCode(true);
        }

        toast.success("Status atualizado.");
        } catch (error) {
        toast.error(getErrorMessage(error));
        } finally {
        setRefreshing(false);
        }
    }

    
    async function handleDisconnect() {
    setDisconnecting(true);

    try {
        await api.post("/whatsapp/connection/disconnect");

        setQrCode(null);
        setPhone(null);
        previousStatusRef.current = "DISCONNECTED";
        setStatus("DISCONNECTED");
        setDisconnectDialogOpen(false);

        await loadConnection();

        toast.success("WhatsApp desconectado com sucesso.");
    } catch (error) {
        toast.error(getErrorMessage(error));
    } finally {
        setDisconnecting(false);
    }
    }


    return (
        <DashboardPage>
        
            <AlertDialog
            open={disconnectDialogOpen}
            onOpenChange={(open) => {
                if (!disconnecting) {
                setDisconnectDialogOpen(open);
                }
            }}
            >
            <AlertDialogContent className="gap-0 p-0 sm:max-w-105">
                <div className="flex items-start justify-between gap-4 p-6 pb-4">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <Unplug size={20} />
                    </div>

                    <AlertDialogHeader className="space-y-1 text-left">
                        <AlertDialogTitle className="text-base">
                            Desconectar WhatsApp?
                        </AlertDialogTitle>

                        <AlertDialogDescription className="text-sm leading-relaxed">
                            Você deixará de enviar notificações aos seus clientes
                            por essa conexão. Será necessário conectar novamente
                            para voltar a utilizar o WhatsApp.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="-mr-2 -mt-2 size-8 shrink-0 text-muted-foreground"
                    disabled={disconnecting}
                    onClick={() => setDisconnectDialogOpen(false)}
                    aria-label="Fechar diálogo"
                >
                    <X size={18} />
                </Button>
                </div>

                <div className="flex justify-start gap-2 border-t px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={disconnecting}
                        onClick={() => setDisconnectDialogOpen(false)}
                        className="p-4.5 hover:cursor-pointer"
                    >
                        Cancelar
                    </Button>

                    <Button
                        type="button"
                        variant="destructive"
                        disabled={disconnecting}
                        onClick={() => void handleDisconnect()}
                        className="p-4.5 hover:cursor-pointer"
                    >
                        {disconnecting ? (
                        <>
                            <Loader2 className="mr-2 size-4 animate-spin" />
                            Desconectando...
                        </>
                        ) : (
                            "Desconectar"
                        )}
                    </Button>
                </div>
            </AlertDialogContent>
            </AlertDialog>


        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <MessageCircle size={24} />
                </div>

                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Conexão WhatsApp
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Gerencie a conexão usada para enviar mensagens aos seus clientes.
                    </p>
                </div>
            </div>
        </div>

        <ConnectionActions
            connected={connected}
            connecting={connecting}
            refreshing={refreshing}
            disconnecting={disconnecting}
            onConnect={handleConnect}
            onRefresh={handleRefresh}
            onDisconnect={() => setDisconnectDialogOpen(true)}
        />

        {loading ? (
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
            Carregando informações da conexão...
            </div>
        ) : (
            <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
                <ConnectionStatusCard
                status={status}
                phone={phone}
                lastConnectedAt={lastConnectedAt}
                />

                <ConnectionInstructions />
            </div>

            <ConnectionQRCode
                qrCode={qrCode}
                loading={qrLoading}
                connected={connected}
                refreshing={refreshing}
                onRefresh={handleRefresh}
            />
            </div>
        )}
        </DashboardPage>
    );
}
