import { apiClient } from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import { StudyPlan, PaginatedResponse, QueryParams } from '@/types';
import { buildQueryString } from '@/lib/query-utils';

export type GeneratePlanPayload = { topic: string; durationDays: number };

export const studyPlanService = {
  /**
   * Fetch a paginated list of study plans
   */
  getPlans: async (params?: QueryParams): Promise<PaginatedResponse<StudyPlan>> => {
    const query = buildQueryString(params);
    const data = await apiClient.get<never, PaginatedResponse<StudyPlan>>(`${API_ENDPOINTS.STUDY_PLANNER.BASE}${query}`);
    return data;
  },

  /**
   * Fetch a single study plan by ID
   */
  getPlanById: async (id: string): Promise<StudyPlan> => {
    const data = await apiClient.get<never, StudyPlan>(API_ENDPOINTS.STUDY_PLANNER.BY_ID(id));
    return data;
  },

  /**
   * Generate a new AI-powered study plan
   */
  generatePlan: async (payload: GeneratePlanPayload): Promise<StudyPlan> => {
    const data = await apiClient.post<never, StudyPlan>(API_ENDPOINTS.STUDY_PLANNER.GENERATE, payload);
    return data;
  },

  /**
   * Update an existing study plan
   */
  updatePlan: async (id: string, payload: Partial<StudyPlan>): Promise<StudyPlan> => {
    const data = await apiClient.patch<never, StudyPlan>(API_ENDPOINTS.STUDY_PLANNER.BY_ID(id), payload);
    return data;
  },

  /**
   * Delete a study plan
   */
  deletePlan: async (id: string): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.STUDY_PLANNER.BY_ID(id));
  },
};

