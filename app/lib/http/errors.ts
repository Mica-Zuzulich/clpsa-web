export type HttpErrorKind = 'network' | 'timeout' | 'http' | 'parse';

export class HttpError extends Error {
  readonly kind: HttpErrorKind;
  readonly status?: number;
  readonly body?: unknown;

  constructor(kind: HttpErrorKind, message: string, status?: number, body?: unknown) {
    super(message);
    this.name = 'HttpError';
    this.kind = kind;
    this.status = status;
    this.body = body;
  }

  /** 4xx responses will fail again on retry; everything else may be transient. */
  get isRetryable(): boolean {
    if (this.kind === 'timeout' || this.kind === 'network') return true;
    if (this.kind === 'http') return this.status === undefined || this.status >= 500;
    return false;
  }
}
