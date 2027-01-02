import { NextResponse } from "next/server"
import { z } from "zod"

import {
  checkLocalRateLimit,
  getClientIpFromHeaders,
} from "@/lib/security/rate-limit"
import { getStorefront } from "@/lib/storefront"

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(30).optional(),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().max(80).optional(),
  topic: z.string().trim().max(120).optional(),
  message: z.string().trim().max(4000).optional(),
  source: z.string().trim().max(60).optional(),
})

export async function POST(request: Request) {
  const clientIp = getClientIpFromHeaders(request.headers)
  if (!checkLocalRateLimit(`lead:${clientIp}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 }
    )
  }

  try {
    const parsed = leadSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the required fields." },
        { status: 400 }
      )
    }

    const result = await getStorefront().submitLead({
      ...parsed.data,
      email: parsed.data.email || undefined,
      clientIp,
    })

    return NextResponse.json({ ok: true, ...result })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit inquiry."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

