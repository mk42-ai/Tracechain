export interface ApiErrorData {
  message?: string;
  error?: string;
  [key: string]: unknown;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface ErrorResponse {
  status: number;
  message: string;
  details?: ApiErrorData | null;
}
