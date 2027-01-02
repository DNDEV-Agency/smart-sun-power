import { NextResponse } from "next/server"
import { z } from "zod"

import {
  checkLocalRateLimit,
  getClientIpFromHeaders,
} from "@/lib/security/rate-limit"
import { getStorefront } from "@/lib/storefront"

const checkoutSchema = z.object({
  idempotencyKey: z.string().trim().min(4).max(80),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        itemCode: z.string().trim().optional(),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1),
  customer: z.object({
    fullName: z.string().trim().min(2).max(120),
    phone: z.string().trim().min(10).max(30),
    email: z.string().trim().email(),
    province: z.string().trim().min(2).max(80),
    city: z.string().trim().min(2).max(80),
    address: z.string().trim().min(8).max(400),
    notes: z.string().trim().max(1000).optional(),
  }),
  paymentMethod: z.enum(["cod", "bank", "jazzcash", "easypaisa", "whatsapp"]),
  promoCode: z.string().trim().max(60).optional(),
})

export async function POST(request: Request) {
  const clientIp = getClientIpFromHeaders(request.headers)
  if (!checkLocalRateLimit(`checkout:${clientIp}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many checkout attempts. Please wait a few minutes." },
      { status: 429 }
    )
  }

  try {
    const parsed = checkoutSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid checkout details.", issues: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const result = await getStorefront().placeOrder({
      ...parsed.data,
      clientIp,
    })

    return NextResponse.json({ ok: true, order: result })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not place order."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

