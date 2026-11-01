import { HttpError } from './errors';

const DEFAULT_TIMEOUT_MS = 10_000;

export type RequestOptions = Omit<RequestInit, 'body' | 'signal'> & {
  body?: unknown;
  timeoutMs?: number;
  signal?: AbortSignal;
};

function isJson(response: Response): boolean {
  return response.headers.get('content-type')?.includes('application/json') ?? false;
}

/**
 * `fetch` with a timeout, normalised errors, and JSON handling.
 *
 * Every failure mode surfaces as an `HttpError` so callers never have to tell a
 * network drop apart from a 500 by inspecting exception shapes.
 */
export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { body, timeoutMs = DEFAULT_TIMEOUT_MS, signal, headers, ...rest } = options;

  const timeout = AbortSignal.timeout(timeoutMs);
  // Caller cancellation and the timeout both need to abort the request.
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let response: Response;
  try {
    response = await fetch(url, {
      ...rest,
      signal: combined,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new HttpError('timeout', `Request to ${url} timed out after ${timeoutMs}ms`);
    }
    // A caller-initiated abort is not an error condition; let it propagate.
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new HttpError('network', `Request to ${url} failed`, undefined, error);
  }

  if (!response.ok) {
    const errorBody = isJson(response)
      ? await response.json().catch(() => undefined)
      : await response.text().catch(() => undefined);
    throw new HttpError(
      'http',
      `Request to ${url} failed with ${response.status}`,
      response.status,
      errorBody
    );
  }

  if (response.status === 204 || !isJson(response)) {
    return undefined as T;
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    throw new HttpError('parse', `Response from ${url} was not valid JSON`, response.status, error);
  }
}
