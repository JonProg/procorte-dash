"use client";

import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
} from "lucide-react";

import Image from "next/image";
import { BookingSteps } from "../booking-steps";
import { BookingReviewCard } from "../booking-review-card";
import { CustomerForm } from "../customer-form";
import { PaymentMethodSelector } from "../payment-method-selector";

import type { PublicProduct } from "@/types/public";
import type {
    BookingConfirmationStepProps,
} from "./confirmation-types";

function formatPrice(price: number) {
    return price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

export function BookingConfirmationStep({
    barbershop,
    selectedServices,
    date,
    time,
    customerName,
    customerPhone,
    paymentMethod,
    submitting,
    totalPrice,
    onBack,
    onNameChange,
    onPhoneChange,
    onPaymentMethodChange,
    onSubmit,
    products,
    selectedProducts,
    onProductQuantityChange,
}: BookingConfirmationStepProps) {
    const selectedProductCount = Object.values(
        selectedProducts,
    ).reduce((total, quantity) => total + quantity, 0);

    return (
    <main className="min-h-screen bg-[#050505] pb-32 text-white">
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
        <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
        >
            <ArrowLeft size={18} />
            Voltar
        </button>

        <BookingSteps step={3} />

        <div className="mt-8">
            <h1 className="text-2xl font-semibold sm:text-3xl">
            Confirme seu agendamento
            </h1>

            <p className="mt-2 text-sm text-neutral-400">
            Confira os dados e, se quiser, adicione produtos ao seu pedido.
            </p>
        </div>

        <div className="mt-8 space-y-6">
            <BookingReviewCard
                barbershopName={barbershop.name}
                services={selectedServices}
                date={date}
                time={time}
                timezone={barbershop.timezone}
            />

            {/* Produtos opcionais */}
            <section className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4 sm:p-5">
            <div className="mb-5 flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <ShoppingBag size={20} />
                </div>

                <div className="min-w-0">
                    <h2 className="font-semibold">
                    Produtos da barbearia
                    </h2>

                    <p className="mt-1 text-xs text-neutral-500">
                    Opcional — adicione ao seu agendamento.
                    </p>
                </div>
                </div>

                {selectedProductCount > 0 && (
                <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    {selectedProductCount}{" "}
                    {selectedProductCount === 1 ? "item" : "itens"}
                </span>
                )}
            </div>

            {products.length === 0 ? (
                <div className="rounded-xl border border-dashed border-neutral-800 px-4 py-8 text-center">
                <ShoppingBag
                    size={24}
                    className="mx-auto text-neutral-600"
                />

                <p className="mt-3 text-sm text-neutral-400">
                    Nenhum produto disponível no momento.
                </p>
                </div>
            ) : (
                <div className="space-y-3">
                {products.map((product: PublicProduct) => {
                    const quantity = selectedProducts[product.id] ?? 0;
                    const price = Number(product.sellingPrice);
                    const stock = Number(product.stockQuantity);

                    return (
                    <div
                        key={product.id}
                        className="flex gap-3 rounded-xl border border-neutral-800 bg-[#090909] p-3 sm:gap-4 sm:p-4"
                    >
                        {product.imageUrl ? (
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            width={96}
                            height={96}
                            className="size-20 shrink-0 rounded-lg border border-neutral-800 object-cover sm:size-24"
                        />
                        ) : (
                        <div className="flex size-20 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 sm:size-24">
                            <ShoppingBag
                            size={26}
                            className="text-neutral-600"
                            />
                        </div>
                        )}

                        <div className="flex min-w-0 flex-1 flex-col gap-3">
                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-white">
                            {product.name}
                            </h3>

                            {product.description && (
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-neutral-500">
                                {product.description}
                            </p>
                            )}

                            <p className="mt-2 text-sm font-semibold text-emerald-400">
                            {formatPrice(price)}
                            </p>
                        </div>

                        {/* Seletor de quantidade */}
                        <div className="w-full sm:flex sm:justify-end">
                            <div className="flex w-full items-center justify-between gap-2 rounded-lg border border-neutral-800 bg-neutral-950 p-1 sm:w-auto sm:justify-start sm:gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                onProductQuantityChange(
                                    product.id,
                                    quantity - 1,
                                )
                                }
                                disabled={quantity === 0}
                                aria-label={`Diminuir quantidade de ${product.name}`}
                                className="flex size-8 shrink-0 items-center justify-center rounded-md text-neutral-300 transition hover:bg-neutral-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <Minus size={15} />
                            </button>

                            <div className="flex min-w-0 flex-1 flex-col items-center sm:flex-none">
                                <span className="text-sm font-medium tabular-nums">
                                {quantity}
                                </span>

                                <span className="mt-1 whitespace-nowrap text-[10px] text-neutral-500 sm:text-xs">
                                Qtd. {stock}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                onProductQuantityChange(
                                    product.id,
                                    quantity + 1,
                                )
                                }
                                disabled={quantity >= stock || stock <= 0}
                                aria-label={`Aumentar quantidade de ${product.name}`}
                                className="flex size-8 shrink-0 items-center justify-center rounded-md bg-emerald-500 text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <Plus size={15} />
                            </button>
                            </div>
                        </div>
                        </div>
                    </div>
                    );
                })}
                </div>
            )}

            {selectedProductCount > 0 && (
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-800 pt-4 text-sm">
                <span className="text-neutral-400">
                    Subtotal dos produtos
                </span>

                <span className="shrink-0 font-semibold text-white">
                    {formatPrice(
                    products.reduce(
                        (total, product) =>
                        total +
                        Number(product.sellingPrice) *
                            (selectedProducts[product.id] ?? 0),
                        0,
                    ),
                    )}
                </span>
                </div>
            )}
            </section>

            <CustomerForm
            name={customerName}
            phone={customerPhone}
            onNameChange={onNameChange}
            onPhoneChange={onPhoneChange}
            showPhone={false}
            />

            <PaymentMethodSelector
            value={paymentMethod}
            onChange={onPaymentMethodChange}
            />

            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
            <p className="text-sm leading-6 text-neutral-400">
                Confira os dados do seu agendamento e os produtos
                selecionados antes de confirmar.
            </p>
            </div>
        </div>
        </div>

        {/* Barra fixa inferior */}
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-800 bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="min-w-0">
            <p className="text-xs text-neutral-400">Total</p>

            <p className="text-lg font-semibold">
                {formatPrice(totalPrice)}
            </p>
            </div>

            <button
            type="button"
            onClick={onSubmit}
            disabled={
                submitting ||
                !paymentMethod ||
                customerName.trim().length < 5
            }
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
            >
            {submitting ? "Confirmando..." : "Confirmar agendamento"}

            {!submitting && <ArrowRight size={18} />}
            </button>
        </div>
        </div>
    </main>
    );
}
