"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { progressService } from "@/services/progress.service";

/**
 * Hook to fetch dashboard progress analytics.
 * Refreshes every 2 minutes to keep stats reasonably up to date.
 */
export function useProgressAnalytics() {
  return useQuery({
    queryKey: queryKeys.progress.analytics(),
    queryFn: () => progressService.getAnalytics(),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}
