import "server-only"

import { jwtVerify, SignJWT } from "jose"
import { cookies } from "next/headers"

export const SESSION_COOKIE_NAME = "ssp_session"
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30 // 30 days

export interface SessionPayload {
  userId: string
  customerId: string
  contactId?: string | null
  fullName: string
  phone: string
  email: string
  authMethod: "phone" | "email" | "demo"
}

function getSessionSecret(): Uint8Array {
  const raw = process.env.SESSION_SECRET
  if (!raw || raw.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be set (min 16 chars) in production")
    }
    return new TextEncoder().encode("dev-only-ssp-session-secret-change-me")
  }
  return new TextEncoder().encode(raw)
}

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSessionSecret())
}

export async function verifySession(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSessionSecret())
    if (
      typeof payload.userId !== "string" ||
      typeof payload.customerId !== "string"
    ) {
      return null
    }
    return {
      userId: payload.userId,
      customerId: payload.customerId,
      contactId:
        typeof payload.contactId === "string" ? payload.contactId : null,
      fullName:
        typeof payload.fullName === "string" ? payload.fullName : "Customer",
      phone: typeof payload.phone === "string" ? payload.phone : "",
      email: typeof payload.email === "string" ? payload.email : "",
      authMethod:
        payload.authMethod === "phone" ||
        payload.authMethod === "email" ||
        payload.authMethod === "demo"
          ? payload.authMethod
          : "email",
    }
  } catch {
    return null
  }
}

export async function getServerSession(): Promise<SessionPayload | null> {
  const store = await cookies()
  const token = store.get(SESSION_COOKIE_NAME)?.value
  if (!token) return null
  return verifySession(token)
}

export async function setSessionCookie(payload: SessionPayload): Promise<void> {
  const token = await signSession(payload)
  const store = await cookies()
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  })
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.delete(SESSION_COOKIE_NAME)
}

