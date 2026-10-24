"use client";

import { useMemo, useRef, useState } from "react";
import {
    CalendarDays,
    Check,
    ChevronDown,
    Clock3,
    Coffee,
    Globe2,
    Loader2,
    Power,
    CalendarClock,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

import type { WorkingDay } from "./settings-types";

interface SettingsScheduleProps {
    workingDays: WorkingDay[];
    breakStart?: string | null;
    breakEnd?: string | null;
    timezone?: string | null;
    onUpdated: () => Promise<void>;
}

const DAYS = [
    { value: 0, label: "Domingo", short: "D" },
    { value: 1, label: "Segunda-feira", short: "S" },
    { value: 2, label: "Terça-feira", short: "T" },
    { value: 3, label: "Quarta-feira", short: "Q" },
    { value: 4, label: "Quinta-feira", short: "Q" },
    { value: 5, label: "Sexta-feira", short: "S" },
    { value: 6, label: "Sábado", short: "S" },
];

const DEFAULT_DAYS: WorkingDay[] = [
    {
        dayOfWeek: 0,
        openingTime: "09:00",
        closingTime: "18:00",
        active: false,
    },
    {
        dayOfWeek: 1,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 2,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 3,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 4,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 5,
        openingTime: "09:00",
        closingTime: "18:00",
        active: true,
    },
    {
        dayOfWeek: 6,
        openingTime: "09:00",
        closingTime: "18:00",
        active: false,
    },
];

function createInitialDays(
    workingDays: WorkingDay[],
): WorkingDay[] {
    return DAYS.map(({ value }) => {
        const existing = workingDays.find(
            (day) => day.dayOfWeek === value,
        );

        if (existing) {
            return { ...existing };
        }

        const fallback = DEFAULT_DAYS.find(
            (day) => day.dayOfWeek === value,
        );

        return fallback
            ? { ...fallback }
            : {
                  dayOfWeek: value,
                  openingTime: "09:00",
                  closingTime: "18:00",
                  active: false,
              };
    });
}

function Toggle({
    checked,
    onChange,
    label,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
}) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            onClick={() => onChange(!checked)}
            className={`
                relative inline-flex h-6 w-11 shrink-0
                items-center rounded-full transition-colors
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring focus-visible:ring-offset-2
                focus-visible:ring-offset-background
                ${checked ? "bg-primary" : "bg-muted"}
            `}
        >
            <span
                className={`
                    pointer-events-none block h-4 w-4
                    rounded-full bg-white shadow-sm transition-transform
                    ${checked ? "translate-x-6" : "translate-x-1"}
                `}
            />
        </button>
    );
}

function SectionIcon({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center
        rounded-xl border border-primary/20 bg-primary/10 text-primary">
            {children}
        </div>
    );
}

export function SettingsSchedule({
    workingDays,
    breakStart,
    breakEnd,
    timezone,
    onUpdated,
}: SettingsScheduleProps) {
    const [days, setDays] = useState<WorkingDay[]>(() =>
        createInitialDays(workingDays),
    );

    const [hasBreak, setHasBreak] = useState(
        Boolean(breakStart && breakEnd),
    );

    const [startBreak, setStartBreak] = useState(
        breakStart ?? "12:00",
    );

    const [endBreak, setEndBreak] = useState(
        breakEnd ?? "13:00",
    );

    const [selectedDays, setSelectedDays] = useState<number[]>([
        1, 2, 3, 4, 5,
    ]);

    const [groupOpening, setGroupOpening] = useState("09:00");
    const [groupClosing, setGroupClosing] = useState("18:00");
    const [expandedDay, setExpandedDay] = useState<number | null>(1);
    const [saving, setSaving] = useState(false);

    // Guarda os dias ativos antes de desativar o funcionamento.
    // Assim, é possível restaurar a seleção ao reativar na mesma sessão.
    const previousActiveDays = useRef<number[]>(
        days.filter((day) => day.active).map((day) => day.dayOfWeek),
    );

    const activeDays = useMemo(
        () => days.filter((day) => day.active),
        [days],
    );

    const isOpen = activeDays.length > 0;

    function updateDay(
        dayOfWeek: number,
        changes: Partial<WorkingDay>,
    ) {
        setDays((current) =>
            current.map((day) =>
                day.dayOfWeek === dayOfWeek
                    ? { ...day, ...changes }
                    : day,
            ),
        );
    }

    function toggleDay(dayOfWeek: number, active: boolean) {
        updateDay(dayOfWeek, { active });

        if (active) {
            previousActiveDays.current = Array.from(
                new Set([
                    ...previousActiveDays.current,
                    dayOfWeek,
                ]),
            );
        } else {
            previousActiveDays.current =
                previousActiveDays.current.filter(
                    (value) => value !== dayOfWeek,
                );
        }
    }

    function toggleBarbershop(active: boolean) {
        if (!active) {
            previousActiveDays.current = days
                .filter((day) => day.active)
                .map((day) => day.dayOfWeek);

            setDays((current) =>
                current.map((day) => ({
                    ...day,
                    active: false,
                })),
            );

            return;
        }

        const daysToRestore =
            previousActiveDays.current.length > 0
                ? previousActiveDays.current
                : [1, 2, 3, 4, 5, 6];

        setDays((current) =>
            current.map((day) => ({
                ...day,
                active: daysToRestore.includes(day.dayOfWeek),
            })),
        );
    }

    function toggleSelectedDay(dayOfWeek: number) {
        setSelectedDays((current) =>
            current.includes(dayOfWeek)
                ? current.filter((day) => day !== dayOfWeek)
                : [...current, dayOfWeek].sort((a, b) => a - b),
        );
    }

    function applyGroupSchedule() {
        if (selectedDays.length === 0) {
            toast.error("Selecione pelo menos um dia.");
            return;
        }

        if (groupOpening >= groupClosing) {
            toast.error(
                "O fechamento deve ser posterior à abertura.",
            );
            return;
        }

        setDays((current) =>
            current.map((day) =>
                selectedDays.includes(day.dayOfWeek)
                    ? {
                          ...day,
                          openingTime: groupOpening,
                          closingTime: groupClosing,
                          active: true,
                      }
                    : day,
            ),
        );

        previousActiveDays.current = Array.from(
            new Set([
                ...previousActiveDays.current,
                ...selectedDays,
            ]),
        );

        toast.success(
            `Horário aplicado a ${selectedDays.length} ${
                selectedDays.length === 1 ? "dia" : "dias"
            }.`,
        );
    }

    async function handleSave() {
        const enabledDays = days.filter((day) => day.active);

        if (hasBreak) {
            if (!startBreak || !endBreak) {
                toast.error("Informe o início e o fim da pausa.");
                return;
            }

            if (startBreak >= endBreak) {
                toast.error(
                    "O início da pausa deve ser anterior ao fim.",
                );
                return;
            }
        }

        for (const day of enabledDays) {
            const dayName = DAYS.find(
                (item) => item.value === day.dayOfWeek,
            )?.label;

            if (
                !day.openingTime ||
                !day.closingTime ||
                day.openingTime >= day.closingTime
            ) {
                toast.error(
                    `Confira os horários de ${dayName}. O fechamento deve ser posterior à abertura.`,
                );
                return;
            }

            if (
                hasBreak &&
                (startBreak < day.openingTime ||
                    endBreak > day.closingTime)
            ) {
                toast.error(
                    `A pausa precisa estar dentro do expediente de ${dayName}.`,
                );
                return;
            }
        }

        try {
            setSaving(true);

            await api.patch("/barbershops/profile", {
                workingDays: days.map((day) => ({
                    dayOfWeek: day.dayOfWeek,
                    openingTime: day.openingTime,
                    closingTime: day.closingTime,
                    active: day.active,
                })),
                breakStart: hasBreak ? startBreak : null,
                breakEnd: hasBreak ? endBreak : null,
            });

            await onUpdated();

            previousActiveDays.current = days
                .filter((day) => day.active)
                .map((day) => day.dayOfWeek);

            toast.success("Horários atualizados", {
                description:
                    "As configurações de funcionamento foram salvas.",
            });
        } catch (error) {
            console.error(error);

            toast.error("Não foi possível salvar os horários.", {
                description:
                    "Confira sua conexão e tente novamente.",
            });
        } finally {
            setSaving(false);
        }
    }

    const timezoneLabel =
        timezone === "America/Fortaleza" ||
        !timezone
            ? "Brasília (GMT-3)"
            : timezone;

    return (
        <section className="space-y-5 text-foreground">
            {/* Cabeçalho */}
            <header className="flex flex-col gap-4 border-b border-border pb-5
            sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="     
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/20
                        text-primary
                    ">
                        <CalendarClock size={22} />
                    </div>

                    <div>
                        <h1 className="text-xl font-semibold tracking-tight">
                            Gestão de Horários
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Configure quando sua barbearia aceita
                            agendamentos.
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="gap-2 self-start sm:self-auto"
                >
                    {saving ? (
                        <Loader2
                            size={16}
                            className="animate-spin"
                        />
                    ) : (
                        <Check size={16} />
                    )}
                    {saving ? "Salvando..." : "Salvar horários"}
                </Button>
            </header>

            {/* Status geral */}
            <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <SectionIcon>
                            <Power size={20} />
                        </SectionIcon>

                        <div>
                            <h2 className="font-semibold">
                                Status da barbearia
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {activeDays.length}{" "}
                                {activeDays.length === 1
                                    ? "dia aberto"
                                    : "dias abertos"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span
                            className={`text-sm font-medium ${
                                isOpen
                                    ? "text-primary"
                                    : "text-muted-foreground"
                            }`}
                        >
                            {isOpen ? "Aberta" : "Fechada"}
                        </span>

                        <Toggle
                            checked={isOpen}
                            onChange={toggleBarbershop}
                            label="Ativar ou desativar todos os dias de funcionamento"
                        />
                    </div>
                </div>

                <div
                    className={`mt-5 flex items-center gap-3 rounded-xl border p-3.5 text-sm ${
                        isOpen
                            ? "border-primary/20 bg-primary/5"
                            : "border-border bg-secondary/50"
                    }`}
                >
                    <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                            isOpen ? "bg-primary" : "bg-muted-foreground"
                        }`}
                    />

                    <span className="text-muted-foreground">
                        {isOpen
                            ? "Existem dias configurados para receber agendamentos."
                            : "Nenhum dia está ativo. A agenda ficará sem dias disponíveis."}
                    </span>
                </div>
            </div>

            {/* Conteúdo em duas colunas */}
            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
                {/* Coluna esquerda */}
                <div className="space-y-5">
                    <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
                        <div className="flex items-center gap-3">
                            <SectionIcon>
                                <CalendarDays size={20} />
                            </SectionIcon>

                            <div>
                                <h2 className="font-semibold">
                                    Horários por dia
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Configure cada dia individualmente.
                                </p>
                            </div>
                        </div>

                        {/* Aplicar em grupo */}
                        <div className="mt-5 space-y-4 rounded-xl bg-secondary/60 p-4">
                            <div>
                                <h3 className="text-sm font-medium">
                                    Aplicar horário em grupo
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Selecione os dias que terão o mesmo
                                    expediente.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {DAYS.map((day) => {
                                    const selected =
                                        selectedDays.includes(day.value);

                                    return (
                                        <button
                                            key={day.value}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() =>
                                                toggleSelectedDay(day.value)
                                            }
                                            title={day.label}
                                            className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                                                selected
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-border bg-card text-muted-foreground hover:border-primary/50"
                                            }`}
                                        >
                                            {day.short}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="group-opening"
                                        className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                    >
                                        Abertura
                                    </label>
                                    <input
                                        id="group-opening"
                                        type="time"
                                        value={groupOpening}
                                        onChange={(event) =>
                                            setGroupOpening(
                                                event.target.value,
                                            )
                                        }
                                        className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="group-closing"
                                        className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                    >
                                        Fechamento
                                    </label>
                                    <input
                                        id="group-closing"
                                        type="time"
                                        value={groupClosing}
                                        onChange={(event) =>
                                            setGroupClosing(
                                                event.target.value,
                                            )
                                        }
                                        className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    />
                                </div>
                            </div>

                            <Button
                                type="button"
                                onClick={applyGroupSchedule}
                                className="w-full gap-2"
                                variant="default"
                            >
                                <Check size={16} />
                                Aplicar aos {selectedDays.length}{" "}
                                {selectedDays.length === 1
                                    ? "dias selecionados"
                                    : "dias selecionados"}
                            </Button>
                        </div>

                        {/* Lista de dias */}
                        <div className="mt-4 space-y-2">
                            {DAYS.map((dayInfo) => {
                                const day = days.find(
                                    (item) =>
                                        item.dayOfWeek === dayInfo.value,
                                );

                                if (!day) return null;

                                const expanded =
                                    expandedDay === dayInfo.value;

                                return (
                                    <div
                                        key={dayInfo.value}
                                        className={`overflow-hidden rounded-xl border transition-colors ${
                                            expanded
                                                ? "border-primary/30 bg-secondary/30"
                                                : "border-border bg-card"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 p-3.5">
                                            <div
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${
                                                    day.active
                                                        ? "border-primary/20 bg-primary/10 text-primary"
                                                        : "border-border bg-secondary text-muted-foreground"
                                                }`}
                                            >
                                                {dayInfo.short}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedDay(
                                                        expanded
                                                            ? null
                                                            : dayInfo.value,
                                                    )
                                                }
                                                className="min-w-0 flex-1 text-left"
                                            >
                                                <span className="block truncate text-sm font-medium">
                                                    {dayInfo.label}
                                                </span>
                                                <span className="mt-0.5 block text-xs text-muted-foreground">
                                                    {day.active
                                                        ? `${day.openingTime} - ${day.closingTime}`
                                                        : "Fechado"}
                                                </span>
                                            </button>

                                            <Toggle
                                                checked={day.active}
                                                onChange={(checked) =>
                                                    toggleDay(
                                                        dayInfo.value,
                                                        checked,
                                                    )
                                                }
                                                label={`${day.active ? "Fechar" : "Abrir"} ${dayInfo.label}`}
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedDay(
                                                        expanded
                                                            ? null
                                                            : dayInfo.value,
                                                    )
                                                }
                                                aria-label={
                                                    expanded
                                                        ? "Recolher horários"
                                                        : "Editar horários"
                                                }
                                                className="rounded-md p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                                            >
                                                <ChevronDown
                                                    size={16}
                                                    className={`transition-transform ${
                                                        expanded
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                />
                                            </button>
                                        </div>

                                        {expanded && (
                                            <div className="space-y-4 border-t border-border px-3.5 pb-4 pt-3">
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="space-y-1.5">
                                                        <label
                                                            htmlFor={`opening-${dayInfo.value}`}
                                                            className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                                        >
                                                            Abertura
                                                        </label>
                                                        <input
                                                            id={`opening-${dayInfo.value}`}
                                                            type="time"
                                                            value={
                                                                day.openingTime
                                                            }
                                                            disabled={
                                                                !day.active
                                                            }
                                                            onChange={(event) =>
                                                                updateDay(
                                                                    dayInfo.value,
                                                                    {
                                                                        openingTime:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    },
                                                                )
                                                            }
                                                            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
                                                        />
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <label
                                                            htmlFor={`closing-${dayInfo.value}`}
                                                            className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                                        >
                                                            Fechamento
                                                        </label>
                                                        <input
                                                            id={`closing-${dayInfo.value}`}
                                                            type="time"
                                                            value={
                                                                day.closingTime
                                                            }
                                                            disabled={
                                                                !day.active
                                                            }
                                                            onChange={(event) =>
                                                                updateDay(
                                                                    dayInfo.value,
                                                                    {
                                                                        closingTime:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    },
                                                                )
                                                            }
                                                            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
                                                        />
                                                    </div>
                                                </div>

                                                {hasBreak &&
                                                    day.active &&
                                                    startBreak >=
                                                        day.openingTime &&
                                                    endBreak <=
                                                        day.closingTime && (
                                                        <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted-foreground">
                                                            <Coffee
                                                                size={14}
                                                                className="text-primary"
                                                            />
                                                            Pausa: {startBreak}{" "}
                                                            - {endBreak}
                                                        </div>
                                                    )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Coluna direita */}
                <div className="space-y-5">
                    {/* Intervalo */}
                    <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
                        <div className="flex items-center gap-3">
                            <SectionIcon>
                                <Coffee size={20} />
                            </SectionIcon>

                            <div className="min-w-0 flex-1">
                                <h2 className="font-semibold">
                                    Intervalo / Pausa
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Período sem agendamentos.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-secondary/60 p-3.5">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Coffee size={17} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">
                                        Ativar intervalo
                                    </p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Bloqueia horários durante a pausa.
                                    </p>
                                </div>
                            </div>

                            <Toggle
                                checked={hasBreak}
                                onChange={setHasBreak}
                                label="Ativar intervalo"
                            />
                        </div>

                        {hasBreak && (
                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="break-start"
                                        className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                    >
                                        Início
                                    </label>
                                    <input
                                        id="break-start"
                                        type="time"
                                        value={startBreak}
                                        onChange={(event) =>
                                            setStartBreak(
                                                event.target.value,
                                            )
                                        }
                                        className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="break-end"
                                        className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                                    >
                                        Fim
                                    </label>
                                    <input
                                        id="break-end"
                                        type="time"
                                        value={endBreak}
                                        onChange={(event) =>
                                            setEndBreak(
                                                event.target.value,
                                            )
                                        }
                                        className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Fuso horário */}
                    <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
                        <div className="flex items-center gap-3">
                            <SectionIcon>
                                <Globe2 size={20} />
                            </SectionIcon>

                            <div>
                                <h2 className="font-semibold">
                                    Fuso horário
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Referência para os agendamentos.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center gap-3 rounded-xl bg-secondary/60 p-3.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Clock3 size={18} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-medium">
                                    {timezoneLabel}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {timezone || "America/Fortaleza"}
                                </p>
                            </div>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                            Os horários exibidos seguem o fuso configurado
                            para a barbearia. Essa informação é somente
                            informativa nesta tela.
                        </p>
                    </div>

                    {/* Resumo */}
                    <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
                        <div className="flex items-center gap-3">
                            <SectionIcon>
                                <CalendarDays size={20} />
                            </SectionIcon>

                            <div>
                                <h2 className="font-semibold">
                                    Resumo da agenda
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Confira sua configuração antes de salvar.
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 divide-y divide-border">
                            <div className="flex items-center justify-between gap-3 py-3">
                                <span className="text-sm text-muted-foreground">
                                    Dias ativos
                                </span>
                                <span className="text-sm font-semibold">
                                    {activeDays.length} de 7
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 py-3">
                                <span className="text-sm text-muted-foreground">
                                    Intervalo
                                </span>
                                <span className="text-sm font-semibold">
                                    {hasBreak
                                        ? `${startBreak} - ${endBreak}`
                                        : "Desativado"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 py-3">
                                <span className="text-sm text-muted-foreground">
                                    Status
                                </span>
                                <span
                                    className={`text-sm font-semibold ${
                                        isOpen
                                            ? "text-primary"
                                            : "text-muted-foreground"
                                    }`}
                                >
                                    {isOpen
                                        ? "Funcionamento ativo"
                                        : "Sem dias ativos"}
                                </span>
                            </div>
                        </div>

                        <Button
                            type="button"
                            onClick={handleSave}
                            disabled={saving}
                            className="mt-2 w-full gap-2"
                        >
                            {saving ? (
                                <Loader2
                                    size={16}
                                    className="animate-spin"
                                />
                            ) : (
                                <Check size={16} />
                            )}
                            {saving
                                ? "Salvando..."
                                : "Salvar configurações"}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}