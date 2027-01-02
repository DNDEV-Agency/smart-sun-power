import { NextResponse } from "next/server"
import { z } from "zod"

import { setSessionCookie } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

const verifyOtpSchema = z.object({
  channel: z.enum(["whatsapp", "email"]),
  target: z.string().trim().min(5).max(160),
  code: z.string().trim().regex(/^\d{6}$/),
  fullName: z.string().trim().max(120).optional(),
})

export async function POST(request: Request) {
  try {
    const parsed = verifyOtpSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { verified: false, error: "invalid_code" },
        { status: 400 }
      )
    }

    const result = await getStorefront().verifyOtp(parsed.data)
    if (!result.verified || !result.user) {
      return NextResponse.json(result, { status: 401 })
    }

    await setSessionCookie({
      userId: result.user.userId,
      customerId: result.user.customerId,
      contactId: result.user.contactId,
      fullName: result.user.fullName,
      phone: result.user.phone,
      email: result.user.email,
      authMethod: result.user.authMethod,
    })

    return NextResponse.json(result)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Verification failed."
    return NextResponse.json({ verified: false, error: message }, { status: 500 })
  }
}

