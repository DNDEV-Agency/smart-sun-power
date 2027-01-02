import { NextResponse } from "next/server"
import { z } from "zod"

import {
  checkLocalRateLimit,
  getClientIpFromHeaders,
} from "@/lib/security/rate-limit"
import { getStorefront } from "@/lib/storefront"

const requestOtpSchema = z.object({
  channel: z.enum(["whatsapp", "email"]),
  target: z.string().trim().min(5).max(160),
  fullName: z.string().trim().max(120).optional(),
})

export async function POST(request: Request) {
  const clientIp = getClientIpFromHeaders(request.headers)
  if (!checkLocalRateLimit(`otp:${clientIp}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many verification requests. Please wait a few minutes." },
      { status: 429 }
    )
  }

  try {
    const parsed = requestOtpSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid phone number or email." },
        { status: 400 }
      )
    }

    const result = await getStorefront().requestOtp({
      ...parsed.data,
      clientIp,
    })

    if (!result.sent) {
      return NextResponse.json(result, { status: 503 })
    }
    return NextResponse.json(result)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not send verification code."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

