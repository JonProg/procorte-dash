"use client";

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    useRouter,
} from "next/navigation";

import axios from "axios";
import {
    toast,
} from "sonner";

import {
    api,
} from "@/lib/api";

import {
    DEFAULT_WORKING_DAYS,
} from "./setup-constants";

import type {
    WorkingDay,
} from "./setup-types";

export function useSetupBarbershop() {
    const router = useRouter();

    const [
        step,
        setStep,
    ] = useState<1 | 2 | 3>(1);

    const [
        name,
        setName,
    ] = useState("");

    const [
        phone,
        setPhone,
    ] = useState("");

    const [
        address,
        setAddress,
    ] = useState("");

    const [
        workingDays,
        setWorkingDays,
    ] = useState<WorkingDay[]>(
        DEFAULT_WORKING_DAYS,
    );

    const [
        hasBreak,
        setHasBreak,
    ] = useState(false);

    const [
        breakStart,
        setBreakStart,
    ] = useState("12:00");

    const [
        breakEnd,
        setBreakEnd,
    ] = useState("13:30");

    const [
        image,
        setImage,
    ] = useState<File | null>(null);

    const [
        preview,
        setPreview,
    ] = useState<string | null>(
        null,
    );

    const [
        saving,
        setSaving,
    ] = useState(false);

    const activeDays =
        useMemo(
            () =>
                workingDays.filter(
                    (day) =>
                        day.active,
                ),
            [workingDays],
        );

    /*
     * Usuário que já possui barbearia
     * não deve permanecer no setup.
     */
    useEffect(() => {
        let cancelled = false;

        async function checkBarbershop() {
            try {
                await api.get(
                    "/barbershops/profile",
                );

                if (!cancelled) {
                    router.replace(
                        "/dashboard",
                    );
                }
            } catch (error) {
                if (
                    axios.isAxiosError(
                        error,
                    ) &&
                    error.response
                        ?.status === 404
                ) {
                    return;
                }

                console.error(
                    "Erro ao verificar barbearia:",
                    error,
                );
            }
        }

        void checkBarbershop();

        return () => {
            cancelled = true;
        };
    }, [router]);

    function toggleDay(
        dayOfWeek: number,
    ) {
        setWorkingDays(
            (current) =>
                current.map(
                    (day) =>
                        day.dayOfWeek ===
                        dayOfWeek
                            ? {
                                  ...day,
                                  active:
                                      !day.active,
                              }
                            : day,
                ),
        );
    }

    function updateDay(
        dayOfWeek: number,
        field:
            | "openingTime"
            | "closingTime",
        value: string,
    ) {
        setWorkingDays(
            (current) =>
                current.map(
                    (day) =>
                        day.dayOfWeek ===
                        dayOfWeek
                            ? {
                                  ...day,
                                  [field]:
                                      value,
                              }
                            : day,
                ),
        );
    }

    function toggleBreak() {
        setHasBreak(
            (current) => !current,
        );
    }

    function handleImageChange(
        file?: File,
    ) {
        if (!file) {
            return;
        }

        const acceptedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (
            !acceptedTypes.includes(
                file.type,
            )
        ) {
            toast.error(
                "Imagem inválida",
                {
                    description:
                        "Use uma imagem JPG, PNG ou WebP.",
                },
            );

            return;
        }

        if (
            file.size >
            4 * 1024 * 1024
        ) {
            toast.error(
                "Imagem muito grande",
                {
                    description:
                        "A imagem deve ter no máximo 4 MB.",
                },
            );

            return;
        }

        setImage(file);

        const reader =
            new FileReader();

        reader.onload = () => {
            if (
                typeof reader.result ===
                "string"
            ) {
                setPreview(
                    reader.result,
                );
            }
        };

        reader.readAsDataURL(file);
    }

    function removeImage() {
        setImage(null);
        setPreview(null);
    }

    function validateStepOne() {
        if (
            name.trim().length < 2
        ) {
            toast.error(
                "Nome da barbearia inválido",
                {
                    description:
                        "Informe o nome da sua barbearia.",
                },
            );

            return false;
        }

        const normalizedPhone =
            phone.replace(
                /\D/g,
                "",
            );

        if (
            normalizedPhone.length <
            10
        ) {
            toast.error(
                "WhatsApp inválido",
                {
                    description:
                        "Informe um número de telefone válido.",
                },
            );

            return false;
        }

        return true;
    }

    function validateStepTwo() {
        if (
            activeDays.length === 0
        ) {
            toast.error(
                "Nenhum dia selecionado",
                {
                    description:
                        "Selecione pelo menos um dia de funcionamento.",
                },
            );

            return false;
        }

        for (const day of activeDays) {
            if (
                day.openingTime >=
                day.closingTime
            ) {
                toast.error(
                    "Horário inválido",
                    {
                        description:
                            "O horário de abertura deve ser menor que o fechamento.",
                    },
                );

                return false;
            }
        }

        if (!hasBreak) {
            return true;
        }

        if (
            breakStart >= breakEnd
        ) {
            toast.error(
                "Pausa inválida",
                {
                    description:
                        "O início da pausa deve ser menor que o fim.",
                },
            );

            return false;
        }

        /*
         * A pausa precisa caber dentro
         * do horário de algum dia.
         */
        const breakInsideWorkingHours =
            activeDays.some(
                (day) =>
                    breakStart >=
                        day.openingTime &&
                    breakEnd <=
                        day.closingTime,
            );

        if (
            !breakInsideWorkingHours
        ) {
            toast.error(
                "Pausa fora do expediente",
                {
                    description:
                        "A pausa precisa estar dentro de um horário de funcionamento.",
                },
            );

            return false;
        }

        return true;
    }

    function nextStep() {
        if (step === 1) {
            if (!validateStepOne()) {
                return;
            }

            setStep(2);
            return;
        }

        if (step === 2) {
            if (!validateStepTwo()) {
                return;
            }

            setStep(3);
        }
    }

    function previousStep() {
        if (step === 2) {
            setStep(1);
            return;
        }

        if (step === 3) {
            setStep(2);
        }
    }

    async function createBarbershop() {
        if (!validateStepOne()) {
            setStep(1);
            return;
        }

        if (!validateStepTwo()) {
            setStep(2);
            return;
        }

        try {
            setSaving(true);

            const selectedWorkingDays =
                workingDays.filter(
                    (day) =>
                        day.active,
                );

            await api.post(
                "/barbershops",
                {
                    name: name.trim(),

                    phone: phone.replace(
                        /\D/g,
                        "",
                    ),

                    address:
                        address.trim() ||
                        undefined,

                    breakStart:
                        hasBreak
                            ? breakStart
                            : undefined,

                    breakEnd:
                        hasBreak
                            ? breakEnd
                            : undefined,

                    workingDays:
                        selectedWorkingDays,
                },
            );

            if (image) {
                const formData =
                    new FormData();

                formData.append(
                    "image",
                    image,
                );

                try {
                    await api.patch(
                        "/barbershops/profile/image",
                        formData,
                        {
                            headers: {
                                "Content-Type":
                                    "multipart/form-data",
                            },
                        },
                    );
                } catch (error) {
                    console.error(
                        "Erro ao enviar imagem:",
                        error,
                    );

                    toast.warning(
                        "Barbearia criada sem a foto",
                        {
                            description:
                                "Você poderá adicionar a foto depois nas configurações.",
                        },
                    );
                }
            }

            toast.success(
                "Barbearia criada!",
                {
                    description:
                        "Sua barbearia está pronta para começar.",
                },
            );

            router.replace(
                "/dashboard",
            );
        } catch (error) {
            console.error(
                "Erro ao criar barbearia:",
                error,
            );

            const message =
                axios.isAxiosError(
                    error,
                )
                    ? error.response
                          ?.data
                          ?.message ??
                      "Não foi possível criar sua barbearia."
                    : "Não foi possível criar sua barbearia.";

            toast.error(
                "Não foi possível criar sua barbearia",
                {
                    description:
                        Array.isArray(
                            message,
                        )
                            ? message.join(
                                  ", ",
                              )
                            : message,
                },
            );
        } finally {
            setSaving(false);
        }
    }

    return {
        step,

        name,
        setName,

        phone,
        setPhone,

        address,
        setAddress,

        workingDays,

        hasBreak,
        breakStart,
        breakEnd,

        image,
        preview,

        saving,

        toggleDay,
        updateDay,

        toggleBreak,

        setBreakStart,
        setBreakEnd,

        handleImageChange,
        removeImage,

        nextStep,
        previousStep,
        createBarbershop,
    };
}