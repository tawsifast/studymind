/**
 * Generic API Response wrapper to match Express backend responses
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

/**
 * Generic Paginated Response
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Standard Query Parameters
 */
export interface QueryParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  search?: string;
  [key: string]: any;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface StudyPlan {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  topics: StudyTopic[];
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface StudyTopic {
  _id: string;
  title: string;
  description?: string;
  estimatedHours: number;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface Review {
  _id: string;
  userId: string;
  topicId: string;
  confidenceLevel: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  nextReviewDate: string;
  createdAt: string;
}

export interface ProgressAnalytics {
  totalStudyPlans: number;
  completedTopics: number;
  averageConfidence: number;
  studyStreakDays: number;
}
