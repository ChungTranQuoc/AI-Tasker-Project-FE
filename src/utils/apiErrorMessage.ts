import { isAxiosError } from "axios";

type ApiErrorBody = {
  message?: string;
  messages?: string;
  result?: unknown;
};

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (!isAxiosError<ApiErrorBody>(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const data = error.response?.data;
  const result = data?.result;

  if (Array.isArray(result) && result.length > 0) {
    return result.join(", ");
  }

  if (typeof result === "string" && result.trim()) {
    return result;
  }

  return data?.messages ?? data?.message ?? fallback;
}
