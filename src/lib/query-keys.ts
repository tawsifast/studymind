/**
 * Centralized registry of all TanStack Query keys.
 * Structured as factory functions for consistent, hierarchical cache management.
 * Using nested arrays ensures fine-grained invalidation.
 */
export const queryKeys = {
  user: {
    all: () => ['user'] as const,
    profile: () => ['user', 'profile'] as const,
  },
  studyPlans: {
    all: () => ['studyPlans'] as const,
    lists: () => ['studyPlans', 'list'] as const,
    list: (params?: Record<string, unknown>) =>
      ['studyPlans', 'list', params] as const,
    detail: (id: string) => ['studyPlans', 'detail', id] as const,
  },
  reviews: {
    all: () => ['reviews'] as const,
    lists: () => ['reviews', 'list'] as const,
    list: (params?: Record<string, unknown>) =>
      ['reviews', 'list', params] as const,
    pending: () => ['reviews', 'pending'] as const,
  },
  progress: {
    all: () => ['progress'] as const,
    analytics: () => ['progress', 'analytics'] as const,
  },
} as const;
