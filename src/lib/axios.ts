import axios, { AxiosError } from 'axios';
import { env } from '@/config/env';
import { APP_CONSTANTS } from '@/config/constants';
import { ApiResponse } from '@/types';

export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  timeout: APP_CONSTANTS.API.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for session cookies to be sent to the Express backend
});

// Request interceptor for API calls
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for API calls
apiClient.interceptors.response.use(
  (response) => {
    // If the backend wraps everything in ApiResponse, we can return response.data directly
    return response.data;
  },
  async (error: AxiosError<ApiResponse>) => {
    // Standardize error format based on our Express backend's expected error structure
    const customError = {
      message: error.response?.data?.message || error.message || 'An unexpected error occurred',
      status: error.response?.status || 500,
      data: error.response?.data?.data,
    };
    
    // Optionally trigger a global toast or redirect on 401 Unauthorized
    if (customError.status === 401) {
      // Handle unauthorized (e.g., clear local state, redirect to login if necessary)
    }

    return Promise.reject(customError);
  }
);
