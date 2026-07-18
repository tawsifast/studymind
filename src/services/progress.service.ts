import { apiClient } from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import { ProgressAnalytics } from '@/types';

export const progressService = {
  /**
   * Fetch high-level progress analytics for the dashboard
   */
  getAnalytics: async (): Promise<ProgressAnalytics> => {
    const data = await apiClient.get<never, ProgressAnalytics>(API_ENDPOINTS.PROGRESS.ANALYTICS);
    return data;
  },
};

