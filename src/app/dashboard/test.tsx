"use client";

import { useState } from "react";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Copy,
    ExternalLink,
    Menu,
    MessageCircle,
    Plus,
    RefreshCw,
    Scissors,
    Users,
    X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const appointments = [
    {
        time: "09:00",
        name: "Carlos Eduardo",
        service: "Corte Degradê",
        status: "Confirmado",
    },
    {
        time: "10:30",
        name: "Mateus Silva",
        service: "Corte + Barba",
        status: "Confirmado",
    },
    {
        time: "13:00",
        name: "João Victor",
        service: "Barba",
        status: "Pendente",
    },
    {
        time: "14:30",
        name: "Rafael Lima",
        service: "Corte Degradê",
        status: "Confirmado",
    },
];

export default function DashboardPage() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [newAppointment, setNewAppointment] = useState(false);

    return (
        <main className="min-h-screen bg-[#050505] text-white">
        {/* =====================================================
            SIDEBAR DESKTOP
        ===================================================== */}

        <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-[#1c1c1c] bg-[#080808] md:flex md:flex-col">
            <div className="flex h-20 items-center gap-3 border-b border-[#1c1c1c] px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                <Scissors size={18} />
            </div>

            <div>
                <div className="font-bold">MeuCorte</div>

                <div className="text-xs text-neutral-500">
                Painel da barbearia
                </div>
            </div>
            </div>

            <nav className="flex-1 space-y-1 p-4">
            <NavItem
                active
                icon={<span className="text-base">⌂</span>}
                label="Início"
            />

            <NavItem
                icon={<CalendarDays size={17} />}
                label="Agendamentos"
            />

            <NavItem
                icon={<Users size={17} />}
                label="Clientes"
            />

            <NavItem
                icon={<Scissors size={17} />}
                label="Serviços"
            />

            <NavItem
                icon={<span className="text-base">R$</span>}
                label="Financeiro"
            />

            <NavItem
                icon={<span className="text-base">⚙</span>}
                label="Configurações"
            />
            </nav>

            <div className="border-t border-[#1c1c1c] p-4">
            <div className="rounded-xl border border-[#202020] bg-[#0d0d0d] p-3">
                <div className="text-sm font-semibold">
                Barbearia do Jonas
                </div>

                <div className="mt-1 text-xs text-neutral-500">
                Plano profissional
                </div>
            </div>
            </div>
        </aside>

        {/* =====================================================
            HEADER MOBILE
        ===================================================== */}

        <header className="border-b border-[#171717] px-4 py-4 md:ml-64 md:hidden">
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <button
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#242424] bg-[#0a0a0a]"
                >
                <Menu size={22} />
                </button>

                <div>
                <h1 className="text-lg font-bold">
                    Dashboard
                </h1>

                <p className="text-xs text-neutral-500">
                    Gerencie sua barbearia.
                </p>
                </div>
            </div>

            <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#242424]">
                <RefreshCw size={16} />
                </button>

                <button className="hidden h-10 items-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-black sm:flex">
                <ExternalLink size={16} />
                Ver Site
                </button>
            </div>
            </div>
        </header>

        {/* =====================================================
            MENU MOBILE
        ===================================================== */}

        {menuOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
            <div
                className="absolute inset-0 bg-black/70"
                onClick={() => setMenuOpen(false)}
            />

            <aside className="absolute left-0 top-0 h-full w-70 border-r border-[#222] bg-[#080808] p-5">
                <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                    <Scissors size={18} />
                    </div>

                    <b>MeuCorte</b>
                </div>

                <button
                    onClick={() => setMenuOpen(false)}
                    className="text-neutral-500 hover:text-white"
                >
                    <X size={20} />
                </button>
                </div>

                <nav className="space-y-1">
                <NavItem
                    active
                    icon={<span>⌂</span>}
                    label="Início"
                />

                <NavItem
                    icon={<CalendarDays size={17} />}
                    label="Agendamentos"
                />

                <NavItem
                    icon={<Users size={17} />}
                    label="Clientes"
                />

                <NavItem
                    icon={<Scissors size={17} />}
                    label="Serviços"
                />

                <NavItem
                    icon={<span>R$</span>}
                    label="Financeiro"
                />

                <NavItem
                    icon={<span>⚙</span>}
                    label="Configurações"
                />
                </nav>
            </aside>
            </div>
        )}

        {/* =====================================================
            CONTEÚDO
        ===================================================== */}

        <section className="md:ml-64">
            <div className="mx-auto max-w-6xl px-4 py-5 pb-28 md:px-8 md:py-8 md:pb-8">

            {/* HEADER DESKTOP */}

            <div className="mb-7 hidden items-center justify-between md:flex">
                <div>
                <h1 className="text-2xl font-bold">
                    Dashboard
                </h1>

                <p className="mt-1 text-sm text-neutral-500">
                    Aproveite para atualizar seus serviços e preços.
                </p>
                </div>

                <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262626]">
                    <RefreshCw size={16} />
                </button>

                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262626]">
                    <Copy size={16} />
                </button>

                <button className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-black">
                    <ExternalLink size={16} />
                    Ver Site
                </button>
                </div>
            </div>

            {/* =====================================================
                SAUDAÇÃO
            ===================================================== */}

            <section className="overflow-hidden rounded-2xl border border-[#1d1d1d] bg-[#0b0b0b]">
                <div className="p-5 md:p-7">
                <div className="flex items-start justify-between">
                    <div>
                    <div className="mb-2 text-sm text-neutral-500">
                        Domingo, 13 de setembro
                    </div>

                    <h2 className="text-2xl font-bold md:text-3xl">
                        Bom dia, Jonas!
                    </h2>

                    <p className="mt-1 max-w-lg text-sm leading-6 text-neutral-500">
                        Aqui está o resumo da sua barbearia hoje.
                    </p>
                    </div>

                    <div className="hidden text-4xl md:block">
                    ☀️
                    </div>
                </div>

                {/* STATUS */}

                <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-emerald-900/50 bg-[#06251a] px-4 py-3">
                    <CheckCircle2
                    className="text-emerald-400"
                    size={20}
                    />

                    <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                        Status
                    </div>

                    <div className="text-sm font-semibold">
                        Agenda livre
                    </div>
                    </div>
                </div>
                </div>

                <button className="flex w-full items-center justify-between border-t border-[#191919] px-5 py-4 text-sm text-neutral-400 transition hover:bg-[#101010] md:px-7">
                Ver agenda completa

                <ArrowRight size={17} />
                </button>
            </section>

            {/* =====================================================
                WHATSAPP
            ===================================================== */}

            <section className="mt-4 flex items-center gap-3 rounded-2xl border border-[#222] bg-[#080808] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101010] text-neutral-400">
                <MessageCircle size={19} />
                </div>

                <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold">
                    WhatsApp desconectado.
                </div>

                <div className="mt-0.5 text-xs text-neutral-500">
                    Conecte para enviar mensagens automáticas.
                </div>
                </div>

                <Button variant="default" className={"px-6 py-5"}>
                    Conectar
                </Button>
            </section>

            {/* =====================================================
                MÉTRICAS
            ===================================================== */}

            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                <Metric
                label="Agendamentos"
                value="4"
                icon={<CalendarDays size={17} />}
                />

                <Metric
                label="Clientes"
                value="128"
                icon={<Users size={17} />}
                />

                <Metric
                label="Faturamento"
                value="R$ 245"
                icon={<span className="text-xs">R$</span>}
                />

                <Metric
                label="Serviços"
                value="4"
                icon={<Scissors size={17} />}
                />
            </div>

            {/* =====================================================
                PRÓXIMOS HORÁRIOS
            ===================================================== */}

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
                <section className="rounded-2xl border border-[#1d1d1d] bg-[#0b0b0b]">
                <div className="flex items-center justify-between border-b border-[#1a1a1a] p-5">
                    <div>
                    <h3 className="font-bold">
                        Próximos horários
                    </h3>

                    <p className="mt-1 text-xs text-neutral-500">
                        Agendamentos de hoje
                    </p>
                    </div>

                    <button className="text-xs text-neutral-400 hover:text-white">
                    Ver todos
                    </button>
                </div>

                <div className="divide-y divide-[#171717]">
                    {appointments.map((appointment) => (
                    <div
                        key={appointment.time}
                        className="flex items-center gap-4 p-4"
                    >
                        <div className="w-12 text-sm font-bold">
                        {appointment.time}
                        </div>

                        <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">
                            {appointment.name}
                        </div>

                        <div className="mt-0.5 truncate text-xs text-neutral-500">
                            {appointment.service}
                        </div>
                        </div>

                        <span
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                            appointment.status === "Confirmado"
                            ? "border-emerald-900/60 bg-emerald-950/30 text-emerald-300"
                            : "border-[#292929] bg-[#111] text-neutral-400"
                        }`}
                        >
                        {appointment.status}
                        </span>
                    </div>
                    ))}
                </div>
                </section>

                {/* INFORMAÇÕES DESKTOP */}

                <div className="hidden space-y-4 lg:block">
                <InfoCard
                    icon={<MessageCircle size={19} />}
                    title="WhatsApp"
                    description="Conecte para enviar lembretes automáticos."
                    action="Conectar"
                />

                <InfoCard
                    icon={<Clock3 size={19} />}
                    title="Horário de funcionamento"
                    description="Seg a Sáb · 08:00 — 19:00"
                />
                </div>
            </div>

            {/* =====================================================
                AÇÕES RÁPIDAS
            ===================================================== */}

            <div className="mt-6 grid gap-3 md:grid-cols-3">
                <QuickAction
                icon={<Plus size={20} />}
                title="Novo Agendamento"
                subtitle="Criar agendamento rápido"
                onClick={() => setNewAppointment(true)}
                />

                <QuickAction
                icon={<Scissors size={20} />}
                title="Nova Comanda"
                subtitle="Criar nova comanda"
                />

                <QuickAction
                icon={<CalendarDays size={20} />}
                title="Ver Agendamentos"
                subtitle="Gerenciar todos os horários"
                />
            </div>
            </div>
        </section>

        {/* =====================================================
            BOTTOM NAVIGATION MOBILE
        ===================================================== */}

        <nav className="fixed bottom-2 left-1/2 z-40 flex w-[calc(100%-18px)] max-w-md -translate-x-1/2 items-center justify-between rounded-[22px] border border-[#252525] bg-[#0b0b0b]/95 p-1.5 shadow-2xl backdrop-blur md:hidden">

            <BottomItem
            icon={<span className="text-lg">▦</span>}
            label="Início"
            active
            />

            <BottomItem
            icon={<CalendarDays size={18} />}
            label="Agenda"
            />

            {/* BOTÃO + */}

            <button
            onClick={() => setNewAppointment(true)}
            className="flex h-14 w-14 -translate-y-4 items-center justify-center rounded-full border border-emerald-300/50 bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,.25)] transition hover:bg-emerald-400 active:scale-95"
            >
            <Plus
                size={29}
                strokeWidth={1.7}
            />
            </button>

            <BottomItem
            icon={<span className="text-sm">R$</span>}
            label="Financeiro"
            />

            <BottomItem
            icon={<span className="text-lg">▤</span>}
            label="Comandas"
            />
        </nav>

        {/* =====================================================
            MODAL NOVO AGENDAMENTO
        ===================================================== */}

        {newAppointment && (
            <NewAppointmentModal
            onClose={() => setNewAppointment(false)}
            />
        )}
        </main>
    );
    }

    /* ============================================================
    COMPONENTE SIDEBAR
    ============================================================ */

    function NavItem({
    icon,
    label,
    active = false,
    }: {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    }) {
    return (
        <button
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
            active
            ? "bg-white font-semibold text-black"
            : "text-neutral-400 hover:bg-[#111] hover:text-white"
        }`}
        >
        <span className="flex w-5 justify-center">
            {icon}
        </span>

        {label}
        </button>
    );
    }

    /* ============================================================
    BOTTOM ITEM
    ============================================================ */

    function BottomItem({
    icon,
    label,
    active = false,
    }: {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    }) {
    return (
        <button
        className={`flex min-w-14.5 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-[10px] transition ${
            active
            ? "bg-[#151515] text-emerald-400"
            : "text-neutral-500"
        }`}
        >
        {icon}

        <span>
            {label}
        </span>
        </button>
    );
    }

    /* ============================================================
    MÉTRICA
    ============================================================ */

    function Metric({
    label,
    value,
    icon,
    }: {
    label: string;
    value: string;
    icon: React.ReactNode;
    }) {
    return (
        <div className="rounded-2xl border border-[#1c1c1c] bg-[#0b0b0b] p-4 transition hover:border-[#2c2c2c]">
        <div className="flex items-center gap-2 text-xs text-neutral-500">
            {icon}
            {label}
        </div>

        <div className="mt-2 text-lg font-bold">
            {value}
        </div>
        </div>
    );
    }

    /* ============================================================
    INFO CARD
    ============================================================ */

    function InfoCard({
    icon,
    title,
    description,
    action,
    }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    action?: string;
    }) {
    return (
        <div className="rounded-2xl border border-[#1d1d1d] bg-[#0b0b0b] p-5">
        <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#121212] p-3 text-neutral-300">
            {icon}
            </div>

            <div className="min-w-0 flex-1">
            <div className="text-sm font-bold">
                {title}
            </div>

            <div className="mt-1 text-xs leading-5 text-neutral-500">
                {description}
            </div>
            </div>
        </div>

        {action && (
            <button className="mt-4 w-full rounded-xl border border-[#282828] py-2.5 text-xs font-semibold transition hover:bg-[#151515]">
            {action}
            </button>
        )}
        </div>
    );
    }

    /* ============================================================
    QUICK ACTION
    ============================================================ */

    function QuickAction({
    icon,
    title,
    subtitle,
    onClick,
    }: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onClick?: () => void;
    }) {
    return (
        <button
        onClick={onClick}
        className="flex items-center gap-4 rounded-2xl border border-[#1c1c1c] bg-[#0b0b0b] p-4 text-left transition hover:border-[#333] active:scale-[0.99]"
        >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06251a] text-emerald-400">
            {icon}
        </div>

        <div>
            <div className="text-sm font-bold">
            {title}
            </div>

            <div className="mt-1 text-xs text-neutral-500">
            {subtitle}
            </div>
        </div>
        </button>
    );
    }

    /* ============================================================
    MODAL NOVO AGENDAMENTO
    ============================================================ */

    function NewAppointmentModal({
    onClose,
    }: {
    onClose: () => void;
    }) {
    return (
        <div className="fixed inset-0 z-70 flex items-end justify-center bg-black/75 md:items-center md:p-6">
        <div className="w-full max-w-lg rounded-t-3xl border border-[#282828] bg-[#0b0b0b] p-5 md:rounded-3xl">

            <div className="mb-5 flex items-center justify-between">
            <div>
                <h2 className="text-lg font-bold">
                Novo agendamento
                </h2>

                <p className="mt-1 text-xs text-neutral-500">
                Crie um horário manualmente.
                </p>
            </div>

            <button
                onClick={onClose}
                className="rounded-xl p-2 text-neutral-500 transition hover:bg-[#151515] hover:text-white"
            >
                <X size={20} />
            </button>
            </div>

            <div className="space-y-4">

            {/* CLIENTE */}

            <Field
                label="Cliente"
                placeholder="Nome do cliente"
            />

            {/* SERVIÇO */}

            <div>
                <label className="mb-2 block text-xs text-neutral-500">
                Serviço
                </label>

                <select className="w-full rounded-xl border border-[#292929] bg-[#080808] px-3 py-3 text-sm text-white outline-none focus:border-[#444]">
                <option>
                    Corte Degradê — R$ 35
                </option>

                <option>
                    Corte + Barba — R$ 55
                </option>

                <option>
                    Barba — R$ 25
                </option>
                </select>
            </div>

            {/* DATA / HORÁRIO */}

            <div className="grid grid-cols-2 gap-3">
                <Field
                label="Data"
                type="date"
                />

                <Field
                label="Horário"
                type="time"
                />
            </div>

            {/* BOTÃO */}

            <button
                onClick={onClose}
                className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-black transition hover:bg-emerald-400 active:scale-[0.99]"
            >
                Criar agendamento
            </button>
            </div>
        </div>
        </div>
    );
    }

    /* ============================================================
    INPUT
    ============================================================ */

    function Field({
    label,
    placeholder,
    type = "text",
    }: {
    label: string;
    placeholder?: string;
    type?: string;
    }) {
    return (
        <label className="block">
        <span className="mb-2 block text-xs text-neutral-500">
            {label}
        </span>

        <input
            type={type}
            placeholder={placeholder}
            className="w-full rounded-xl border border-[#292929] bg-[#080808] px-3 py-3 text-sm text-white outline-none placeholder:text-neutral-700 focus:border-[#444]"
        />
        </label>
    );
}