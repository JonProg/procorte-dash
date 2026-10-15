
import { Check, Smartphone } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const steps = [
  "Abra o WhatsApp no celular da barbearia.",
  "Acesse Configurações ou Menu e escolha Aparelhos conectados.",
  'Toque em "Conectar aparelho".',
  "Aponte a câmera para o QR Code exibido no ProCorte.",
];

export function ConnectionInstructions() {
    return (
        <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
            <Smartphone size={20} />
            Como conectar
            </CardTitle>
            <CardDescription>
            Siga estes passos para vincular o número da sua barbearia.
            </CardDescription>
        </CardHeader>

        <CardContent>
            <ol className="space-y-4">
            {steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                    {index + 1}
                </span>
                <p className="pt-1 text-sm text-muted-foreground">
                    {step}
                </p>
                </li>
            ))}
            </ol>

            <div className="mt-5 flex gap-2 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
            <Check size={18} className="mt-0.5 shrink-0" />
            <p>
                Mantenha o celular conectado à internet para ajudar a preservar
                a conexão.
            </p>
            </div>
        </CardContent>
        </Card>
    );
}
