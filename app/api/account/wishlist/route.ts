import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

const wishlistSchema = z.object({
  itemCode: z.string().trim().min(1),
})

export async function POST(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const parsed = wishlistSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "itemCode required." }, { status: 400 })
    }
    const res = await getStorefront().toggleWishlist(
      session.userId,
      session.customerId,
      parsed.data.itemCode
    )
    return NextResponse.json(res)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update wishlist."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

