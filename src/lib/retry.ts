const permanentCodes = new Set(["EAUTH", "EENVELOPE", "EMESSAGE"]);

type MailError = {
  code?: string;
  responseCode?: number;
};

export function isRetryableMailError(error: unknown) {
  if (!error || typeof error !== "object") return true;
  const mailError = error as MailError;
  if (mailError.code && permanentCodes.has(mailError.code)) return false;
  if (typeof mailError.responseCode === "number" && mailError.responseCode >= 500) {
    return false;
  }
  return true;
}

function defaultSleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withRetry<T>(
  task: () => Promise<T>,
  options: {
    attempts?: number;
    delaysMs?: number[];
    isRetryable?: (error: unknown) => boolean;
    sleep?: (ms: number) => Promise<void>;
    onError?: (error: unknown, attempt: number, willRetry: boolean) => void;
  } = {},
): Promise<T> {
  const attempts = options.attempts ?? 3;
  const delaysMs = options.delaysMs ?? [500, 1500];
  const isRetryable = options.isRetryable ?? (() => true);
  const sleep = options.sleep ?? defaultSleep;
  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      const willRetry = attempt < attempts && isRetryable(error);
      options.onError?.(error, attempt, willRetry);
      if (!willRetry) break;
      await sleep(delaysMs[attempt - 1] ?? delaysMs[delaysMs.length - 1] ?? 1500);
    }
  }

  throw lastError;
}
