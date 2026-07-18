export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE: '/users/profile',
  },
  STUDY_PLANNER: {
    BASE: '/study-plans',
    GENERATE: '/study-plans/generate',
    BY_ID: (id: string) => `/study-plans/${id}`,
  },
  REVIEWS: {
    BASE: '/reviews',
    PENDING: '/reviews/pending',
    BY_ID: (id: string) => `/reviews/${id}`,
  },
  PROGRESS: {
    ANALYTICS: '/progress/analytics',
    STREAK: '/progress/streak',
  }
} as const;

