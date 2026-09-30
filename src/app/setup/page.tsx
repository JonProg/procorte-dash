"use client";

import {
    SetupFooter,
} from "@/components/setup/setup-footer";

import {
    SetupHeader,
} from "@/components/setup/setup-header";

import {
    SetupInfoStep,
} from "@/components/setup/setup-info-step";

import {
    SetupProgress,
} from "@/components/setup/setup-progress";

import {
    SetupReviewStep,
} from "@/components/setup/setup-review-step";

import {
    SetupScheduleStep,
} from "@/components/setup/setup-schedule-step";

import {
    useSetupBarbershop,
} from "@/components/setup/use-setup-barbershop";

export default function SetupPage() {
    const setup =
        useSetupBarbershop();

    return (
        <div className="min-h-screen bg-[#050505] px-4 py-6 text-white sm:px-6 sm:py-10">
            <div className="mx-auto w-full max-w-2xl">
                <SetupHeader />

                <SetupProgress
                    step={setup.step}
                />

                <div className="overflow-hidden rounded-3xl border border-neutral-900 bg-[#0b0b0b]">
                    <div className="p-5 sm:p-7">
                        {setup.step ===
                            1 && (
                            <SetupInfoStep
                                name={
                                    setup.name
                                }
                                phone={
                                    setup.phone
                                }
                                address={
                                    setup.address
                                }
                                preview={
                                    setup.preview
                                }
                                saving={
                                    setup.saving
                                }
                                onNameChange={
                                    setup.setName
                                }
                                onPhoneChange={
                                    setup.setPhone
                                }
                                onAddressChange={
                                    setup.setAddress
                                }
                                onImageChange={
                                    setup.handleImageChange
                                }
                                onRemoveImage={
                                    setup.removeImage
                                }
                            />
                        )}

                        {setup.step ===
                            2 && (
                            <SetupScheduleStep
                                workingDays={
                                    setup.workingDays
                                }
                                hasBreak={
                                    setup.hasBreak
                                }
                                breakStart={
                                    setup.breakStart
                                }
                                breakEnd={
                                    setup.breakEnd
                                }
                                saving={
                                    setup.saving
                                }
                                onToggleDay={
                                    setup.toggleDay
                                }
                                onUpdateDay={
                                    setup.updateDay
                                }
                                onToggleBreak={
                                    setup.toggleBreak
                                }
                                onBreakStartChange={
                                    setup.setBreakStart
                                }
                                onBreakEndChange={
                                    setup.setBreakEnd
                                }
                            />
                        )}

                        {setup.step ===
                            3 && (
                            <SetupReviewStep
                                name={
                                    setup.name
                                }
                                phone={
                                    setup.phone
                                }
                                address={
                                    setup.address
                                }
                                workingDays={
                                    setup.workingDays
                                }
                                hasBreak={
                                    setup.hasBreak
                                }
                                breakStart={
                                    setup.breakStart
                                }
                                breakEnd={
                                    setup.breakEnd
                                }
                                preview={
                                    setup.preview
                                }
                            />
                        )}
                    </div>

                    <SetupFooter
                        step={
                            setup.step
                        }
                        saving={
                            setup.saving
                        }
                        onBack={
                            setup.previousStep
                        }
                        onNext={
                            setup.nextStep
                        }
                        onCreate={
                            setup.createBarbershop
                        }
                    />
                </div>

                <p className="mt-5 text-center text-xs text-neutral-700">
                    Você poderá alterar essas informações depois nas configurações.
                </p>
            </div>
        </div>
    );
}