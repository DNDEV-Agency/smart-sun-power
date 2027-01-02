import { NextResponse } from "next/server"
import { z } from "zod"

import { getStorefront } from "@/lib/storefront"

const promoSchema = z.object({
  code: z.string().trim().min(1).max(60),
  subtotalPkr: z.number().nonnegative(),
})

export async function POST(request: Request) {
  try {
    const parsed = promoSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ valid: false, discountPkr: 0 }, { status: 400 })
    }
    const result = await getStorefront().validatePromoCode(
      parsed.data.code,
      parsed.data.subtotalPkr
    )
    return NextResponse.json(result)
  } catch {
    return NextResponse.json(
      { valid: false, discountPkr: 0, error: "Could not validate promo code." },
      { status: 500 }
    )
  }
}

