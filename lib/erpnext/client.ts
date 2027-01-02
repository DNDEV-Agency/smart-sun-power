import "server-only"

export class ErpNextError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = "ErpNextError"
    this.status = status
    this.details = details
  }
}

export interface ErpNextFetchOptions {
  revalidate?: number | false
  tags?: string[]
  cache?: RequestCache
  timeoutMs?: number
}

function getConfig() {
  const baseUrl = process.env.ERPNEXT_URL?.replace(/\/+$/, "")
  const apiKey = process.env.ERPNEXT_API_KEY
  const apiSecret = process.env.ERPNEXT_API_SECRET
  if (!baseUrl || !apiKey || !apiSecret) {
    throw new ErpNextError("ERPNext environment variables are not configured", 500)
  }
  return { baseUrl, apiKey, apiSecret }
}

export function isErpNextConfigured(): boolean {
  return Boolean(
    process.env.ERPNEXT_URL &&
      process.env.ERPNEXT_API_KEY &&
      process.env.ERPNEXT_API_SECRET
  )
}

async function fetchWithRetry(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const attempt = async () => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    try {
      return await fetch(url, { ...init, signal: controller.signal })
    } finally {
      clearTimeout(timer)
    }
  }

  try {
    const res = await attempt()
    if (res.status >= 502 && res.status <= 504) {
      await new Promise((r) => setTimeout(r, 150))
      return await attempt()
    }
    return res
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new ErpNextError("ERPNext request timed out", 504)
    }
    throw err
  }
}

function extractMessage(json: unknown, fallback: string): string {
  if (json && typeof json === "object") {
    const record = json as Record<string, unknown>
    if (Array.isArray(record.errors) && record.errors.length > 0) {
      const first = record.errors[0] as Record<string, unknown>
      if (typeof first?.message === "string" && first.message.trim()) {
        return first.message
      }
    }
    if (typeof record.exception === "string" && record.exception.trim()) {
      return record.exception
    }
    if (typeof record.message === "string" && record.message.trim()) {
      return record.message
    }
  }
  return fallback
}

export async function callErpMethod<T>(
  methodPath: string,
  payload?: Record<string, unknown>,
  options: ErpNextFetchOptions = {}
): Promise<T> {
  const { baseUrl, apiKey, apiSecret } = getConfig()
  const url = `${baseUrl}/api/v2/method/${methodPath}`
  const isCacheable = options.cache !== "no-store" && options.revalidate !== false

  const init: RequestInit & {
    next?: { revalidate?: number | false; tags?: string[] }
  } = {
    method: "POST",
    headers: {
      Authorization: `token ${apiKey}:${apiSecret}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload ?? {}),
    cache: isCacheable ? undefined : "no-store",
  }

  if (isCacheable && (options.revalidate !== undefined || options.tags?.length)) {
    init.next = {
      revalidate: options.revalidate,
      tags: options.tags,
    }
  }

  const res = await fetchWithRetry(url, init, options.timeoutMs ?? 8000)
  const json = (await res.json().catch(() => null)) as Record<string, unknown> | null

  if (!res.ok) {
    throw new ErpNextError(
      extractMessage(json, `ERPNext error ${res.status}`),
      res.status,
      json?.errors ?? json
    )
  }

  // Frappe API v2 returns `{ data: ... }`; fallback to `.message` for compatibility.
  if (json && "data" in json) {
    return json.data as T
  }
  if (json && "message" in json) {
    return json.message as T
  }
  return json as T
}

