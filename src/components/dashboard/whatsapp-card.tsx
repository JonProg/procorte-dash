import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function WhatsAppCard() {
  return (
    <Card className="border border-neutral-800 bg-[#0d0d0d]">
      <div className="flex items-center gap-3 pt-0 pr-4 pl-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-neutral-400">
          <MessageCircle size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white">
            WhatsApp desconectado.
          </p>

          <p className="mt-0.5 text-xs text-muted-foreground">
            Conecte para enviar mensagens automáticas.
          </p>
        </div>

        <Button
          variant="default"
          className="text-white font-normal text-[13px] border-neutral-800 px-5.5 py-5
          transition hover:border hover:border-green-600 hover:bg-green-950/60"
        >
          Conectar
        </Button>
      </div>
    </Card>
  );
}