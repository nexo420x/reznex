/**
 * Motor in-memory de Rate Limiting și protecție Anti-Brute-Force pentru API-uri.
 * Limitează cererile per IP pentru a preveni atacurile automate de scanare sau suprasolicitare.
 */

interface RateLimitTracker {
  count: number;
  resetAt: number;
}

const trackerMap = new Map<string, RateLimitTracker>();

// Curățare automată periodică la fiecare 5 minute a intrărilor expirate pentru a menține memoria curată
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of trackerMap.entries()) {
    if (now > value.resetAt) {
      trackerMap.delete(key);
    }
  }
}, 5 * 60 * 1000);

export interface RateLimitOptions {
  limit?: number;      // Numărul maxim de cereri permise în fereastră (implicit: 20)
  windowMs?: number;   // Durata ferestrei în milisecunde (implicit: 60,000ms = 1 minut)
}

export function checkRateLimit(
  identifier: string,
  options: RateLimitOptions = {}
): { success: boolean; remaining: number; resetInSeconds: number } {
  const limit = options.limit || 20;
  const windowMs = options.windowMs || 60 * 1000;
  const now = Date.now();

  const record = trackerMap.get(identifier);

  if (!record || now > record.resetAt) {
    trackerMap.set(identifier, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      success: true,
      remaining: limit - 1,
      resetInSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (record.count >= limit) {
    const resetInSeconds = Math.ceil((record.resetAt - now) / 1000);
    return {
      success: false,
      remaining: 0,
      resetInSeconds: resetInSeconds > 0 ? resetInSeconds : 1,
    };
  }

  record.count += 1;
  trackerMap.set(identifier, record);

  return {
    success: true,
    remaining: limit - record.count,
    resetInSeconds: Math.ceil((record.resetAt - now) / 1000),
  };
}

/**
 * Extrage IP-ul de origine din cererea HTTP în mod sigur (compatibil Vercel/proxies).
 */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

