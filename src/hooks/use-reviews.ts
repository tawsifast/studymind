"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { reviewService, SubmitReviewPayload } from "@/services/review.service";
import { QueryParams } from "@/types";

/**
 * Hook to fetch a paginated list of all reviews.
 */
export function useReviews(params?: QueryParams) {
  return useQuery({
    queryKey: queryKeys.reviews.list(params),
    queryFn: () => reviewService.getReviews(params),
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch reviews that are due for study (pending reviews).
 * Refreshes every 5 minutes automatically.
 */
export function usePendingReviews() {
  return useQuery({
    queryKey: queryKeys.reviews.pending(),
    queryFn: () => reviewService.getPendingReviews(),
    refetchInterval: 1000 * 60 * 5, // Re-check every 5 minutes
  });
}

/**
 * Hook to submit a spaced-repetition review for a topic.
 * Invalidates both the pending and full review list caches on success.
 */
export function useSubmitReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitReviewPayload) =>
      reviewService.submitReview(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all() });
      // Also refresh progress analytics as completing a review affects stats
      queryClient.invalidateQueries({ queryKey: queryKeys.progress.analytics() });
    },
  });
}
