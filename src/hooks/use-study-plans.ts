"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { studyPlanService, GeneratePlanPayload } from "@/services/studyPlan.service";
import { QueryParams, StudyPlan } from "@/types";

/**
 * Hook to fetch a paginated list of study plans.
 * Uses `keepPreviousData` to prevent layout shifts during pagination.
 */
export function useStudyPlans(params?: QueryParams) {
  return useQuery({
    queryKey: queryKeys.studyPlans.list(params),
    queryFn: () => studyPlanService.getPlans(params),
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch a single study plan by ID.
 * Only runs if `id` is provided.
 */
export function useStudyPlan(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.studyPlans.detail(id!),
    queryFn: () => studyPlanService.getPlanById(id!),
    enabled: !!id,
  });
}

/**
 * Hook to generate a new AI-powered study plan.
 * Invalidates the study plans list cache on success.
 */
export function useGenerateStudyPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GeneratePlanPayload) =>
      studyPlanService.generatePlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.studyPlans.lists() });
    },
  });
}

/**
 * Hook to update an existing study plan.
 * Invalidates both the list cache and the specific plan's detail cache.
 */
export function useUpdateStudyPlan(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<StudyPlan>) =>
      studyPlanService.updatePlan(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.studyPlans.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.studyPlans.lists() });
    },
  });
}

/**
 * Hook to delete a study plan.
 * Removes the entry from the cache immediately on success.
 */
export function useDeleteStudyPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => studyPlanService.deletePlan(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.studyPlans.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.studyPlans.lists() });
    },
  });
}
