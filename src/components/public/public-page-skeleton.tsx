export function PublicPageSkeleton() {
    return (
        <div className="min-h-screen bg-black">
            <div className="mx-auto max-w-4xl px-4 pb-8 pt-14 text-center">
                <div className="mx-auto h-32 w-32 animate-pulse rounded-full bg-neutral-900" />

                <div className="mx-auto mt-5 h-9 w-64 animate-pulse rounded-lg bg-neutral-900" />

                <div className="mx-auto mt-4 h-8 w-24 animate-pulse rounded-full bg-neutral-900" />

                <div className="mx-auto mt-6 h-10 w-full max-w-2xl animate-pulse rounded-full bg-neutral-900" />
            </div>

            <div className="mx-auto max-w-6xl px-4 pb-20 pt-6">
                <div className="mx-auto mb-8 h-10 w-52 animate-pulse rounded-lg bg-neutral-900" />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({
                        length: 3,
                    }).map(
                        (
                            _,
                            index,
                        ) => (
                            <div
                                key={
                                    index
                                }
                                className="overflow-hidden rounded-2xl border border-neutral-900 bg-[#090909]"
                            >
                                <div className="h-64 animate-pulse bg-neutral-900" />

                                <div className="space-y-3 p-4">
                                    <div className="h-5 w-32 animate-pulse rounded bg-neutral-900" />

                                    <div className="h-4 w-full animate-pulse rounded bg-neutral-900" />

                                    <div className="h-11 w-full animate-pulse rounded-xl bg-neutral-900" />
                                </div>
                            </div>
                        ),
                    )}
                </div>
            </div>
        </div>
    );
}