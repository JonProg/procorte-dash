"use client";

import { useEffect, useMemo, useState } from "react";

import {
    CalendarDays,
    Check,
    ChevronLeft,
    ChevronRight,
    Clock3,
    UserRound,
    Users,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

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
                    w-[calc(100%-24px)]
                    max-w-xl
                    overflow-hidden
                    border-neutral-800
                    bg-[#090909]
                    p-0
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
                <div className="max-h-[60vh] overflow-y-auto px-6 py-6">
                    {/* STEP 1 */}
                    {step === 1 && (
                        <div className="space-y-5">
                            <div>
                                <div className="mb-2 flex items-center gap-2">
                                    <Users
                                        size={17}
                                        className="text-emerald-400"
                                    />

                                    <label className="text-sm font-semibold">
                                        Cliente existente
                                    </label>
                                </div>

                                <Select
                                    value={clientId}
                                    onValueChange={(value) => {
                                        if (!value) return;
                                        
                                        setClientId(value);

                                        if (value === "new") {
                                            setCustomerName("");
                                            setWhatsapp("");
                                        }
                                    }}
                                >
                                    <SelectTrigger className="h-11 border-neutral-800 bg-neutral-950">
                                        <SelectValue placeholder="Selecione um cliente" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="new">
                                            + Novo cliente
                                        </SelectItem>

                                        {clients.map((client) => (
                                            <SelectItem
                                                key={client.id}
                                                value={client.id}
                                            >
                                                {client.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <p className="mt-2 text-xs text-neutral-500">
                                    Se o cliente já estiver cadastrado,
                                    selecione-o para preencher os dados.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold">
                                    Nome completo
                                </label>

                                <div className="relative">
                                    <UserRound
                                        size={17}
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
                                        placeholder="Nome completo do cliente"
                                        className="
                                            h-11
                                            border-neutral-800
                                            bg-neutral-950
                                            pl-10
                                        "
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold">
                                    WhatsApp
                                </label>

                                <Input
                                    value={whatsapp}
                                    onChange={(event) =>
                                        setWhatsapp(
                                            event.target.value
                                        )
                                    }
                                    placeholder="(83) 99999-9999"
                                    className="
                                        h-11
                                        border-neutral-800
                                        bg-neutral-950
                                    "
                                />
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
                <DialogFooter className="border-t border-neutral-800 bg-[#0b0b0b] px-6 py-4">
                    <div className="flex w-full items-center justify-between gap-3">
                        {step > 1 ? (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleBack}
                                className="border-neutral-800"
                            >
                                <ChevronLeft size={16} />
                                Voltar
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                                className="border-neutral-800"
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
                                    bg-emerald-500
                                    text-black
                                    hover:bg-emerald-400
                                "
                            >
                                Continuar
                                <ChevronRight size={16} />
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                onClick={handleSubmit}
                                disabled={!date || !time}
                                className="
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