import { getApiBaseUrl } from "./config";

export class ApiError extends Error {
  status: number;
  isTimeout: boolean;
  isNetworkError: boolean;

  constructor(
    status: number,
    message: string,
    options?: { isTimeout?: boolean; isNetworkError?: boolean }
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.isTimeout = Boolean(options?.isTimeout);
    this.isNetworkError = Boolean(options?.isNetworkError);
  }
}

export interface ApiFetchOptions extends RequestInit {
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 20000;

export async function apiFetch<T = unknown>(
  path: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, signal: externalSignal, headers, ...rest } = options;

  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith("http")
    ? path
    : `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

  const controller = new AbortController();
  let didTimeout = false;

  const onExternalAbort = () => {
    controller.abort(externalSignal?.reason);
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  const timer = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, timeoutMs);

  const mergedHeaders = new Headers(headers);
  if (
    rest.body !== undefined &&
    !(rest.body instanceof FormData) &&
    !mergedHeaders.has("Content-Type")
  ) {
    mergedHeaders.set("Content-Type", "application/json");
  }

  try {
    const response = await fetch(normalizedPath, {
      ...rest,
      headers: mergedHeaders,
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") || "";
    let payload: unknown = null;

    if (contentType.includes("application/json")) {
      payload = await response.json().catch(() => null);
    } else {
      const text = await response.text().catch(() => "");
      if (text) {
        try {
          payload = JSON.parse(text);
        } catch {
          payload = { message: text };
        }
      }
    }

    if (!response.ok) {
      const extractedMessage =
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof (payload as { message?: unknown }).message === "string" &&
        (payload as { message: string }).message.trim()
          ? (payload as { message: string }).message.trim()
          : `Request failed with HTTP ${response.status}`;

      throw new ApiError(response.status, extractedMessage);
    }

    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      if (didTimeout) {
        throw new ApiError(
          408,
          "Request timed out. The server may be waking up — please try again.",
          { isTimeout: true }
        );
      }
      throw error;
    }

    throw new ApiError(
      0,
      "Unable to reach the backend server. Please check your connection and try again.",
      { isNetworkError: true }
    );
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }
}
