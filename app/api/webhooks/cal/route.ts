import crypto from "node:crypto"
import { NextResponse } from "next/server"

import { getStorefront } from "@/lib/storefront"

function verifyCalSignature(body: string, sig: string | null): boolean {
  const secret = process.env.CAL_WEBHOOK_SECRET
  if (!secret) return true // allow only when explicitly unconfigured in dev; set in prod
  if (!sig) return false
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body, "utf8")
    .digest("hex")
  const a = Buffer.from(sig, "utf8")
  const b = Buffer.from(expected, "utf8")
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  const rawBody = await request.text()
  const sig = request.headers.get("x-cal-signature-256")
  if (process.env.NODE_ENV === "production" && !process.env.CAL_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "CAL_WEBHOOK_SECRET not configured" },
      { status: 503 }
    )
  }
  if (!verifyCalSignature(rawBody, sig)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
  }

  try {
    const body = JSON.parse(rawBody) as {
      triggerEvent?: string
      payload?: {
        title?: string
        startTime?: string
        attendees?: { name?: string; email?: string; phoneNumber?: string }[]
        responses?: Record<string, { value?: string }>
      }
    }
    if (body.triggerEvent !== "BOOKING_CREATED") {
      return NextResponse.json({ ignored: true })
    }

    const attendee = body.payload?.attendees?.[0]
    const phone =
      attendee?.phoneNumber ??
      body.payload?.responses?.phone?.value ??
      undefined

    const result = await getStorefront().submitLead({
      name: attendee?.name || "Consultation Booking",
      email: attendee?.email,
      phone,
      topic: body.payload?.title || "Cal.com Solar Consultation",
      message: `Scheduled via Cal.com for ${body.payload?.startTime ?? "TBD"}`,
      source: "Website",
    })

    return NextResponse.json({ ok: true, leadName: result.leadName })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

