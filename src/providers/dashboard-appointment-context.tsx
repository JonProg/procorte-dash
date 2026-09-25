"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

interface DashboardAppointmentContextValue {
  openNewAppointment: () => void;
  closeNewAppointment: () => void;
}

const DashboardAppointmentContext =
  createContext<
    DashboardAppointmentContextValue | undefined
  >(undefined);

export function DashboardAppointmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
    const [open, setOpen] =
        useState(false);

    return (
        <DashboardAppointmentContext.Provider
        value={{
            openNewAppointment: () =>
            setOpen(true),

            closeNewAppointment: () =>
            setOpen(false),
        }}
        >
        {children}

        {/* O dialog fica no Provider */}
        <NewAppointmentDialogGlobal
            open={open}
            onOpenChange={setOpen}
        />
        </DashboardAppointmentContext.Provider>
    );
}

export function useDashboardAppointment() {
    const context =
        useContext(
        DashboardAppointmentContext,
        );

    if (!context) {
        throw new Error(
        "useDashboardAppointment deve ser usado dentro de DashboardAppointmentProvider.",
        );
    }

    return context;
}

/*
 * Mantemos o import aqui para o provider
 * controlar o único dialog do dashboard.
 */
import {
  NewAppointmentDialog as NewAppointmentDialogGlobal,
} from "@/components/dashboard/new-appointment/new-appointment-dialog";