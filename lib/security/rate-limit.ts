// Lightweight in-memory pre-filter for local/single-node dev.
// Authoritative rate limiting for OTP, leads, and checkout is enforced in Frappe Redis.

const buckets = new Map<string, number[]>()

export function checkLocalRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const cutoff = now - windowMs
  const timestamps = (buckets.get(key) ?? []).filter((t) => t > cutoff)
  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps)
    return false
  }
  timestamps.push(now)
  buckets.set(key, timestamps)
  return true
}

export function getClientIpFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown"
  }
  return headers.get("x-real-ip")?.trim() || "unknown"
}

