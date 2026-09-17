"use client";

import { useState } from "react";
import {
    ChevronsUpDown,
    Phone,
    Plus,
    Search,
    UserRound,
    Check,
} from "lucide-react";

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Input } from "@/components/ui/input";

import {
    Client,
    clients,
} from "./appointment-types";

interface AppointmentClientStepProps {
    clientId: string;
    customerName: string;
    whatsapp: string;

    onClientChange: (
        clientId: string,
        name: string,
        whatsapp: string
    ) => void;

    onNameChange: (name: string) => void;
    onWhatsappChange: (whatsapp: string) => void;
}

export function AppointmentClientStep({
    clientId,
    customerName,
    whatsapp,
    onClientChange,
    onNameChange,
    onWhatsappChange,
}: AppointmentClientStepProps) {
    const [open, setOpen] = useState(false);

    function selectClient(client: Client) {
        onClientChange(
            client.id,
            client.name,
            client.whatsapp
        );

        setOpen(false);
    }

    function selectNewClient() {
        onClientChange("new", "", "");

        setOpen(false);
    }

    const selectedClient = clients.find(
        (client) => client.id === clientId
    );

    return (
        <div className="space-y-5">
            {/* Buscar cliente */}
            <div className="flex flex-col gap-2">
                <label className="text-[13px] font-normal text-white/60">
                    BUSCAR CLIENTE
                </label>

                <Popover
                    open={open}
                    onOpenChange={setOpen}
                >
                    <PopoverTrigger
                        render={
                            <button
                                type="button"
                                className="
                                    flex
                                    h-12
                                    w-full
                                    items-center
                                    justify-between
                                    rounded-xl
                                    border
                                    border-neutral-800
                                    bg-neutral-950
                                    px-4
                                    text-left
                                    transition
                                    hover:border-neutral-700
                                "
                            />
                        }
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <Search
                                size={19}
                                className="shrink-0 text-neutral-500"
                            />

                            <span
                                className={
                                    clientId
                                        ? "truncate text-sm text-white"
                                        : "text-sm text-neutral-500"
                                }
                            >
                                {clientId === "new"
                                    ? "Novo cliente"
                                    : selectedClient?.name ??
                                    "Selecione ou digite para buscar..."}
                            </span>
                        </div>

                        <ChevronsUpDown
                            size={17}
                            className="shrink-0 text-neutral-500"
                        />
                    </PopoverTrigger>

                    <PopoverContent
                        side="bottom"
                        align="start"
                        sideOffset={8}
                        className="
                            w-(--anchor-width)
                            min-w-75
                            max-w-[calc(100vw-2rem)]
                            max-h-65
                            overflow-hidden
                            border-neutral-800
                            bg-[#0b0b0b]
                            p-0
                            text-white
                        "
                    >
                        <Command className="bg-[#0b0b0b]">
                            <CommandInput
                                placeholder="Digite para buscar..."
                                className="
                                    h-12
                                    border-none
                                    text-sm
                                    text-white
                                    placeholder:text-neutral-500
                                "
                            />

                            <CommandList className="max-h-70">
                                <CommandEmpty className="py-6 text-sm text-neutral-500">
                                    Nenhum cliente encontrado.
                                </CommandEmpty>

                                <CommandGroup>
                                    <CommandItem
                                        value="novo cliente"
                                        onSelect={selectNewClient}
                                        className="
                                            cursor-pointer
                                            px-3
                                            py-3
                                            aria-selected:bg-emerald-500/10
                                        "
                                    >
                                        <div className="
                                            mr-3
                                            flex
                                            h-10
                                            w-10
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-emerald-950/60
                                            text-emerald-400
                                        ">
                                            <Plus size={20} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-white">
                                                Novo Cliente
                                            </p>

                                            <p className="text-xs text-neutral-500">
                                                Cadastrar novo cliente
                                            </p>
                                        </div>
                                    </CommandItem>

                                    {clients.map((client) => {
                                        const selected =
                                            clientId === client.id;

                                        return (
                                            <CommandItem
                                                key={client.id}
                                                value={`${client.name} ${client.whatsapp}`}
                                                onSelect={() =>
                                                    selectClient(client)
                                                }
                                                className="
                                                    cursor-pointer
                                                    px-3
                                                    py-3
                                                    aria-selected:bg-emerald-500/10
                                                "
                                            >
                                                <div className="
                                                    mr-3
                                                    flex
                                                    h-10
                                                    w-10
                                                    shrink-0
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    bg-neutral-900
                                                    text-sm
                                                    font-medium
                                                    text-neutral-300
                                                ">
                                                    {client.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold text-white">
                                                        {client.name}
                                                    </p>

                                                    <p className="mt-0.5 text-xs text-neutral-500">
                                                        {client.whatsapp}
                                                    </p>
                                                </div>

                                                <Check
                                                    size={16}
                                                    className={`
                                                        ml-auto
                                                        ${
                                                            selected
                                                                ? "text-emerald-400 opacity-100"
                                                                : "opacity-0"
                                                        }
                                                    `}
                                                />
                                            </CommandItem>
                                        );
                                    })}
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </PopoverContent>
                </Popover>
            </div>

            {/* Nome + WhatsApp */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <label className="text-[13px] text-white/60">
                        NOME COMPLETO
                    </label>

                    <div className="relative">
                        <UserRound
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />

                        <Input
                            value={customerName}
                            onChange={(event) =>
                                onNameChange(
                                    event.target.value
                                )
                            }
                            placeholder="Nome do cliente"
                            className="
                                h-12
                                border-neutral-800
                                bg-neutral-950
                                pl-10
                            "
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[13px] text-white/60">
                        WHATSAPP
                    </label>

                    <div className="relative">
                        <Phone
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />

                        <Input
                            value={whatsapp}
                            onChange={(event) =>
                                onWhatsappChange(
                                    event.target.value
                                )
                            }
                            placeholder="(11) 99999-9999"
                            className="
                                h-12
                                border-neutral-800
                                bg-neutral-950
                                pl-10
                            "
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}