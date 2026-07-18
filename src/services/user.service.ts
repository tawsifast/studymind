import { apiClient } from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import { User } from '@/types';

export const userService = {
  /**
   * Fetch the current logged-in user's profile
   */
  getProfile: async (): Promise<User> => {
    const data = await apiClient.get<never, User>(API_ENDPOINTS.USERS.PROFILE);
    return data;
  },

  /**
   * Update the user's profile
   */
  updateProfile: async (payload: Partial<User>): Promise<User> => {
    const data = await apiClient.patch<never, User>(API_ENDPOINTS.USERS.UPDATE, payload);
    return data;
  },
};
