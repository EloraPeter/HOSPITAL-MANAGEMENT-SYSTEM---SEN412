import axios from 'axios';

interface ApiErrorBody {
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ApiFailure {
  status?: number;
  message?: string;
  errors?: Record<string, string[]>;
}

export function getApiFailure(error: unknown): ApiFailure {
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return { message: error instanceof Error ? error.message : undefined };
  }

  return {
    status: error.response?.status,
    message: error.response?.data?.message,
    errors: error.response?.data?.errors,
  };
}
