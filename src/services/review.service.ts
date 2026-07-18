import { apiClient } from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import { Review, PaginatedResponse, QueryParams } from '@/types';
import { buildQueryString } from '@/lib/query-utils';

export type SubmitReviewPayload = {
  topicId: string;
  confidenceLevel: 1 | 2 | 3 | 4 | 5;
  notes?: string;
};

export const reviewService = {
  /**
   * Fetch all reviews (with pagination)
   */
  getReviews: async (params?: QueryParams): Promise<PaginatedResponse<Review>> => {
    const query = buildQueryString(params);
    const data = await apiClient.get<never, PaginatedResponse<Review>>(`${API_ENDPOINTS.REVIEWS.BASE}${query}`);
    return data;
  },

  /**
   * Fetch pending reviews (topics due for review today or earlier)
   */
  getPendingReviews: async (): Promise<Review[]> => {
    const data = await apiClient.get<never, Review[]>(API_ENDPOINTS.REVIEWS.PENDING);
    return data;
  },

  /**
   * Submit a review for a topic (Spaced Repetition)
   */
  submitReview: async (payload: SubmitReviewPayload): Promise<Review> => {
    const data = await apiClient.post<never, Review>(API_ENDPOINTS.REVIEWS.BASE, payload);
    return data;
  },
};

