"use client";

import { useQueryClient } from "@tanstack/react-query";

export function useInvalidateFinance() {
    const queryClient = useQueryClient();

    return async () => {
        await queryClient.invalidateQueries({
            queryKey: ["finance-summary"],
        });
    };
}