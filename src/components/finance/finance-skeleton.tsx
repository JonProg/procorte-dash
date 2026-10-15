
export function FinanceSkeleton() {
    return (
        <div
        role="status"
        aria-label="Carregando dados financeiros"
        className="space-y-6"
        >
        <span className="sr-only">Carregando financeiro...</span>

        {/* Métricas financeiras */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
            <div
                key={index}
                className="animate-pulse rounded-2xl border border-border bg-card p-5"
            >
                <div className="mb-5 h-10 w-10 rounded-xl bg-muted" />
                <div className="mb-3 h-3 w-28 rounded bg-muted" />
                <div className="mb-3 h-7 w-36 max-w-full rounded bg-muted" />
                <div className="h-3 w-32 max-w-full rounded bg-muted" />
            </div>
            ))}
        </div>

        {/* Gráfico de receitas */}
        <div className="animate-pulse rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-3 h-5 w-44 rounded bg-muted" />
            <div className="mb-8 h-3 w-64 max-w-full rounded bg-muted" />

            <div className="flex h-48 items-end gap-3 sm:gap-5">
            {[45, 70, 52, 85, 60, 95, 72].map((height, index) => (
                <div
                key={index}
                className="flex-1 rounded-t-md bg-muted"
                style={{ height: `${height}%` }}
                />
            ))}
            </div>
        </div>

        {/* Últimos agendamentos */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
            <div className="mb-2 h-4 w-40 animate-pulse rounded bg-muted" />
            <div className="h-3 w-56 max-w-full animate-pulse rounded bg-muted" />
            </div>

            <div className="divide-y divide-border">
            {Array.from({ length: 4 }, (_, index) => (
                <div
                key={index}
                className="flex items-center gap-3 px-5 py-4"
                >
                <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-muted" />

                <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-3 w-36 max-w-full animate-pulse rounded bg-muted" />
                    <div className="h-3 w-48 max-w-full animate-pulse rounded bg-muted" />
                </div>

                <div className="hidden h-5 w-20 animate-pulse rounded bg-muted sm:block" />
                </div>
            ))}
            </div>
        </div>
        </div>
    );
}
