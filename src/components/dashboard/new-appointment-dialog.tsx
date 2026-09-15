"use client";

import { useEffect, useMemo, useState } from "react";

import {
    CalendarDays,
    Check,
    ChevronLeft,
    ChevronRight,
    Clock3,
    UserRound,
    ChevronsUpDown,
    Search,
    Phone,
    Plus,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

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

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Card } from "@/components/ui/card";

interface NewAppointmentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

interface Client {
    id: string;
    name: string;
    whatsapp: string;
}

interface Service {
    id: string;
    name: string;
    durationMinutes: number;
    price: number;
}

const clients: Client[] = [
    {
        id: "1",
        name: "Carlos Eduardo",
        whatsapp: "(83) 99999-1111",
    },
    {
        id: "2",
        name: "Mateus Silva",
        whatsapp: "(83) 98888-2222",
    },
    {
        id: "3",
        name: "João Victor",
        whatsapp: "(83) 97777-3333",
    },
];

const services: Service[] = [
    {
        id: "1",
        name: "Corte Degradê",
        durationMinutes: 45,
        price: 35,
    },
    {
        id: "2",
        name: "Corte + Barba",
        durationMinutes: 60,
        price: 55,
    },
    {
        id: "3",
        name: "Barba",
        durationMinutes: 30,
        price: 25,
    },
    {
        id: "4",
        name: "Corte Social",
        durationMinutes: 45,
        price: 30,
    },
];

const availableTimes = [
    "09:00",
    "09:45",
    "10:30",
    "11:15",
    "13:00",
    "13:45",
    "14:30",
    "15:15",
    "16:00",
    "16:45",
    "17:30",
    "18:15",
];

const steps = [
    {
        number: 1,
        title: "Cliente",
    },
    {
        number: 2,
        title: "Serviços",
    },
    {
        number: 3,
        title: "Horário",
    },
];

export function NewAppointmentDialog({
    open,
    onOpenChange,
}: NewAppointmentDialogProps) {
    const [step, setStep] = useState(1);

    const [clientId, setClientId] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [whatsapp, setWhatsapp] = useState("");

    const [clientOpen, setClientOpen] = useState(false);

    const [selectedServices, setSelectedServices] = useState<string[]>(
        []
    );

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    /*
     * Quando o usuário seleciona um cliente existente,
     * preenchemos automaticamente os dados.
     */
    useEffect(() => {
        if (!clientId || clientId === "new") {
            return;
        }

        const client = clients.find(
            (item) => item.id === clientId
        );

        if (!client) {
            return;
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCustomerName(client.name);
        setWhatsapp(client.whatsapp);
    }, [clientId]);

    /*
     * Resetar formulário quando o dialog for fechado.
     */
    useEffect(() => {
        if (!open) {
            setTimeout(() => {
                setStep(1);
                setClientId("");
                setCustomerName("");
                setWhatsapp("");
                setSelectedServices([]);
                setDate("");
                setTime("");
            }, 200);
        }
    }, [open]);

    /*
     * Serviços selecionados.
     */
    const selectedServiceData = useMemo(() => {
        return services.filter((service) =>
            selectedServices.includes(service.id)
        );
    }, [selectedServices]);

    const totalPrice = useMemo(() => {
        return selectedServiceData.reduce(
            (total, service) => total + service.price,
            0
        );
    }, [selectedServiceData]);

    const totalDuration = useMemo(() => {
        return selectedServiceData.reduce(
            (total, service) =>
                total + service.durationMinutes,
            0
        );
    }, [selectedServiceData]);

    const formattedDuration = useMemo(() => {
        const hours = Math.floor(totalDuration / 60);
        const minutes = totalDuration % 60;

        if (hours === 0) {
            return `${minutes}min`;
        }

        if (minutes === 0) {
            return `${hours}h`;
        }

        return `${hours}h ${minutes}min`;
    }, [totalDuration]);

    function toggleService(serviceId: string) {
        setSelectedServices((current) => {
            if (current.includes(serviceId)) {
                return current.filter(
                    (id) => id !== serviceId
                );
            }

            return [...current, serviceId];
        });
    }

    function handleNext() {
        if (step === 1) {
            if (!customerName.trim() || !whatsapp.trim()) {
                return;
            }

            setStep(2);
            return;
        }

        if (step === 2) {
            if (selectedServices.length === 0) {
                return;
            }

            setStep(3);
            return;
        }
    }

    function handleBack() {
        if (step > 1) {
            setStep((current) => current - 1);
        }
    }

    function handleSubmit() {
        if (!date || !time || selectedServices.length === 0) {
            return;
        }

        const data = {
            customerName,
            whatsapp,
            serviceIds: selectedServices,
            date,
            time,
        };

        console.log("Novo agendamento:", data);

        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    w-[calc(100%-2rem)]
                    max-w-130
                    sm:max-w-130
                    border-neutral-800
                    bg-[#090909]
                    text-white
                    shadow-2xl
                "
            >
                {/* Header */}
                <div className="px-6 pt-6">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">
                            Novo agendamento
                        </DialogTitle>

                        <DialogDescription className="text-sm text-neutral-400">
                            Crie um novo horário para um cliente.
                        </DialogDescription>
                    </DialogHeader>

                    {/* Steps */}
                    <div className="mt-6 flex items-center">
                        {steps.map((item, index) => {
                            const active = step === item.number;
                            const completed =
                                step > item.number;

                            return (
                                <div
                                    key={item.number}
                                    className="flex flex-1 items-center"
                                >
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`
                                                flex
                                                h-7
                                                w-7
                                                items-center
                                                justify-center
                                                rounded-full
                                                text-xs
                                                font-bold
                                                transition
                                                ${
                                                    active ||
                                                    completed
                                                        ? "bg-emerald-500 text-black"
                                                        : "bg-neutral-900 text-neutral-500"
                                                }
                                            `}
                                        >
                                            {completed ? (
                                                <Check size={14} />
                                            ) : (
                                                item.number
                                            )}
                                        </div>

                                        <span
                                            className={`
                                                hidden
                                                text-xs
                                                font-medium
                                                sm:block
                                                ${
                                                    active
                                                        ? "text-white"
                                                        : "text-neutral-500"
                                                }
                                            `}
                                        >
                                            {item.title}
                                        </span>
                                    </div>

                                    {index <
                                        steps.length - 1 && (
                                        <div
                                            className={`
                                                mx-3
                                                h-px
                                                flex-1
                                                ${
                                                    step >
                                                    item.number
                                                        ? "bg-emerald-500"
                                                        : "bg-neutral-800"
                                                }
                                            `}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Content */}
                <div className="max-h-[50vh] overflow-y-auto px-3 py-3">
                    {/* STEP 1 */}
                    {step === 1 && (
                        <div className="space-y-5">
                            {/* Cliente */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[13px] font-normal text-white/60">
                                    BUSCAR CLIENTE
                                </label>

                                <Popover
                                    open={clientOpen}
                                    onOpenChange={setClientOpen}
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
                                        }>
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
                                                        : clientId
                                                        ? clients.find(
                                                                (client) =>
                                                                    client.id ===
                                                                    clientId
                                                            )?.name
                                                        : "Selecione ou digite para buscar..."}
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
                                                    {/* Novo cliente */}
                                                    <CommandItem
                                                        value="novo cliente"
                                                        onSelect={() => {
                                                            setClientId("new");
                                                            setCustomerName("");
                                                            setWhatsapp("");
                                                            setClientOpen(false);
                                                        }}
                                                        className="
                                                            cursor-pointer
                                                            px-3
                                                            py-3
                                                            aria-selected:bg-emerald-500/10
                                                        "
                                                    >
                                                        <div
                                                            className="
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
                                                            "
                                                        >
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

                                                        <Check
                                                            size={16}
                                                            className={`
                                                                ml-auto
                                                                ${
                                                                    clientId === "new"
                                                                        ? "opacity-100 text-emerald-400"
                                                                        : "opacity-0"
                                                                }
                                                            `}
                                                        />
                                                    </CommandItem>

                                                    {/* Clientes existentes */}
                                                    {clients.map((client) => {
                                                        const selected =
                                                            clientId === client.id;

                                                        return (
                                                            <CommandItem
                                                                key={client.id}
                                                                value={`${client.name} ${client.whatsapp}`}
                                                                onSelect={() => {
                                                                    setClientId(
                                                                        client.id
                                                                    );
                                                                    setCustomerName(
                                                                        client.name
                                                                    );
                                                                    setWhatsapp(
                                                                        client.whatsapp
                                                                    );
                                                                    setClientOpen(
                                                                        false
                                                                    );
                                                                }}
                                                                className="
                                                                    cursor-pointer
                                                                    px-3
                                                                    py-3
                                                                    aria-selected:bg-emerald-500/10
                                                                "
                                                            >
                                                                <div
                                                                    className="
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
                                                                    "
                                                                >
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
                                                                                ? "opacity-100 text-emerald-400"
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
                                {/* Nome */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-[13px] font-normal text-white/60">
                                        NOME COMPLETO
                                    </label>

                                    <div className="relative">
                                        <UserRound
                                            size={18}
                                            className="
                                                absolute
                                                left-3
                                                top-1/2
                                                -translate-y-1/2
                                                text-neutral-500
                                            "
                                        />

                                        <Input
                                            value={customerName}
                                            onChange={(event) =>
                                                setCustomerName(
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

                                {/* WhatsApp */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-[13px] font-normal text-white/60">
                                        WHATSAPP
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="
                                                absolute
                                                left-3
                                                top-1/2
                                                -translate-y-1/2
                                                text-neutral-500
                                            "
                                        />

                                        <Input
                                            value={whatsapp}
                                            onChange={(event) =>
                                                setWhatsapp(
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
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Escolha os serviços
                                </h3>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Você pode selecionar mais de um serviço.
                                </p>
                            </div>

                            <div className="space-y-2">
                                {services.map((service) => {
                                    const selected =
                                        selectedServices.includes(
                                            service.id
                                        );

                                    return (
                                        <button
                                            key={service.id}
                                            type="button"
                                            onClick={() =>
                                                toggleService(
                                                    service.id
                                                )
                                            }
                                            className={`
                                                flex
                                                w-full
                                                items-center
                                                gap-3
                                                rounded-xl
                                                border
                                                p-4
                                                text-left
                                                transition
                                                ${
                                                    selected
                                                        ? "border-emerald-500/60 bg-emerald-500/5"
                                                        : "border-neutral-800 bg-neutral-950 hover:border-neutral-700"
                                                }
                                            `}
                                        >
                                            <div
                                                className={`
                                                    flex
                                                    h-5
                                                    w-5
                                                    shrink-0
                                                    items-center
                                                    justify-center
                                                    rounded-md
                                                    border
                                                    ${
                                                        selected
                                                            ? "border-emerald-500 bg-emerald-500 text-black"
                                                            : "border-neutral-700"
                                                    }
                                                `}
                                            >
                                                {selected && (
                                                    <Check size={13} />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-semibold">
                                                    {service.name}
                                                </p>

                                                <div className="mt-1 flex items-center gap-2 text-xs text-neutral-500">
                                                    <span>
                                                        {
                                                            service.durationMinutes
                                                        }{" "}
                                                        min
                                                    </span>

                                                    <span>•</span>

                                                    <span>
                                                        R${" "}
                                                        {service.price.toFixed(
                                                            2
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Resumo */}
                            {selectedServices.length > 0 && (
                                <Card className="border-neutral-800 bg-neutral-950 p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-neutral-500">
                                                Selecionados
                                            </p>

                                            <p className="mt-1 text-sm font-semibold">
                                                {
                                                    selectedServices.length
                                                }{" "}
                                                serviço(s)
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-xs text-neutral-500">
                                                Total
                                            </p>

                                            <p className="mt-1 text-lg font-bold text-emerald-400">
                                                R${" "}
                                                {totalPrice.toFixed(
                                                    2
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
                                        <Clock3 size={14} />

                                        Duração total:{" "}
                                        {formattedDuration}
                                    </div>
                                </Card>
                            )}
                        </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <div className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-semibold">
                                        <CalendarDays
                                            size={16}
                                            className="text-emerald-400"
                                        />
                                        Data
                                    </label>

                                    <Input
                                        type="date"
                                        value={date}
                                        onChange={(event) =>
                                            setDate(
                                                event.target.value
                                            )
                                        }
                                        className="
                                            h-11
                                            border-neutral-800
                                            bg-neutral-950
                                        "
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            Horários disponíveis
                                        </h3>

                                        <p className="mt-1 text-xs text-neutral-500">
                                            Escolha o melhor horário para o
                                            cliente.
                                        </p>
                                    </div>

                                    <Clock3
                                        size={17}
                                        className="text-neutral-500"
                                    />
                                </div>

                                {!date ? (
                                    <div className="rounded-xl border border-dashed border-neutral-800 bg-neutral-950 p-6 text-center">
                                        <CalendarDays
                                            size={24}
                                            className="mx-auto text-neutral-600"
                                        />

                                        <p className="mt-2 text-sm text-neutral-400">
                                            Selecione uma data para ver os
                                            horários.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                                        {availableTimes.map(
                                            (availableTime) => {
                                                const selected =
                                                    time ===
                                                    availableTime;

                                                return (
                                                    <button
                                                        key={
                                                            availableTime
                                                        }
                                                        type="button"
                                                        onClick={() =>
                                                            setTime(
                                                                availableTime
                                                            )
                                                        }
                                                        className={`
                                                            rounded-lg
                                                            border
                                                            px-3
                                                            py-2.5
                                                            text-sm
                                                            font-medium
                                                            transition
                                                            ${
                                                                selected
                                                                    ? "border-emerald-500 bg-emerald-500 text-black"
                                                                    : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                                                            }
                                                        `}
                                                    >
                                                        {
                                                            availableTime
                                                        }
                                                    </button>
                                                );
                                            }
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Resumo final */}
                            {time && (
                                <Card className="border-neutral-800 bg-neutral-950 p-4">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-950/50 text-emerald-400">
                                            <UserRound
                                                size={17}
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold">
                                                {customerName}
                                            </p>

                                            <p className="mt-1 text-xs text-neutral-500">
                                                {selectedServiceData
                                                    .map(
                                                        (service) =>
                                                            service.name
                                                    )
                                                    .join(" + ")}
                                            </p>
                                        </div>

                                        <div className="ml-auto text-right">
                                            <p className="text-sm font-bold text-emerald-400">
                                                {time}
                                            </p>

                                            <p className="mt-1 text-xs text-neutral-500">
                                                {formattedDuration}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <DialogFooter className="border-t border-neutral-700  bg-[#171616]">
                    <div className="flex w-full items-center justify-between gap-3">
                        {step > 1 ? (
                            <Button
                                type="button"
                                onClick={handleBack}
                                className="text-[14px] font-medium text-white px-6 py-5.5"
                            >
                                <ChevronLeft size={16} />
                                Voltar
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                onClick={() => onOpenChange(false)}
                                className="text-[14px] font-medium text-white/50 px-6 py-5.5"
                            >
                                Cancelar
                            </Button>
                        )}

                        {step < 3 ? (
                            <Button
                                type="button"
                                onClick={handleNext}
                                disabled={
                                    step === 1 &&
                                    (!customerName.trim() ||
                                        !whatsapp.trim())
                                }
                                className="
                                    text-[14px]
                                    font-semibold
                                    px-6 py-5.5
                                    bg-emerald-500
                                    text-black
                                    hover:bg-emerald-400
                                "
                            >
                                Próximo
                                <ChevronRight size={16} />
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                onClick={handleSubmit}
                                disabled={!date || !time}
                                className="
                                    text-[14px]
                                    font-semibold
                                    px-6 py-5.5
                                    bg-emerald-500
                                    text-black
                                    hover:bg-emerald-400
                                "
                            >
                                Criar agendamento
                            </Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}