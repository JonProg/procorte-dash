
import {
    Loader2,
    RefreshCw,
    Unplug,
    Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
    connected: boolean;
    connecting: boolean;
    refreshing: boolean;
    disconnecting: boolean;
    onConnect: () => void;
    onRefresh: () => void;
    onDisconnect: () => void;
};

export function ConnectionActions({
    connected,
    connecting,
    refreshing,
    disconnecting,
    onConnect,
    onRefresh,
    onDisconnect,
}: Props) {
    return (
        <div className="flex flex-wrap gap-2">
        {!connected && (
            <Button onClick={onConnect} disabled={connecting}>
            {connecting ? (
                <Loader2 className="mr-2 animate-spin" size={16} />
            ) : (
                <Wifi className="mr-2" size={16} />
            )}
            Conectar WhatsApp
            </Button>
        )}

        <Button
            variant="outline"
            onClick={onRefresh}
            disabled={refreshing || connecting || disconnecting}
        >
            <RefreshCw
            className={`mr-2 size-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Atualizar status
        </Button>

        {connected && (
            <Button
            variant="destructive"
            onClick={onDisconnect}
            disabled={disconnecting}
            >
            {disconnecting ? (
                <Loader2 className="mr-2 animate-spin" size={16} />
            ) : (
                <Unplug className="mr-2" size={16} />
            )}
            Desconectar
            </Button>
        )}
        </div>
    );
}
