
"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, UserRound, UserRoundPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

type Client = {
  id: string;
  name: string;
  phone: string;
  active: boolean;
};

type Props = {
  clients: Client[];
  loading: boolean;
  clientId: string;
  customerName: string;
  whatsapp: string;
  onClientChange: (id: string, name: string, phone: string) => void;
  onNameChange: (name: string) => void;
  onWhatsappChange: (phone: string) => void;
};

export function AppointmentClientStep({
  clients,
  loading,
  clientId,
  customerName,
  whatsapp,
  onClientChange,
  onNameChange,
  onWhatsappChange,
}: Props) {
  const [open, setOpen] = useState(false);

  const selectedClient = clients.find((client) => client.id === clientId);

  const selectNewClient = () => {
    onClientChange("", "", "");
    setOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Cliente existente</Label>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            type="button"
            role="combobox"
            aria-expanded={open}
            className="inline-flex h-9 w-full items-center justify-between rounded-md border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
              <span className="flex min-w-0 items-center gap-2">
                <UserRound className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate">
                  {selectedClient
                    ? `${selectedClient.name} · ${selectedClient.phone}`
                    : "Selecione um cliente"}
                </span>
              </span>
              <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
          </PopoverTrigger>

          <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
            <Command>
              <CommandInput placeholder="Buscar cliente..." />
              <CommandList>
                <CommandEmpty>
                  {loading ? "Carregando clientes..." : "Nenhum cliente encontrado."}
                </CommandEmpty>

                <CommandGroup>
                  {clients.map((client) => (
                    <CommandItem
                      key={client.id}
                      value={`${client.name} ${client.phone}`}
                      onSelect={() => {
                        onClientChange(client.id, client.name, client.phone);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={`mr-2 size-4 ${
                          clientId === client.id ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate">{client.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {client.phone}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full justify-start border-dashed"
        onClick={selectNewClient}
      >
        <UserRoundPlus className="mr-2 size-4" />
        Cadastrar outro cliente neste agendamento
      </Button>

      <div className="space-y-2">
        <Label htmlFor="appointment-customer-name">Nome completo</Label>
        <Input
          id="appointment-customer-name"
          value={customerName}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Nome do cliente"
          autoComplete="name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="appointment-customer-phone">WhatsApp</Label>
        <Input
          id="appointment-customer-phone"
          value={whatsapp}
          onChange={(event) => onWhatsappChange(event.target.value)}
          placeholder="(83) 99999-9999"
          type="tel"
          autoComplete="tel"
        />
        <p className="text-xs text-muted-foreground">
          O número será usado para as notificações do agendamento.
        </p>
      </div>
    </div>
  );
}
