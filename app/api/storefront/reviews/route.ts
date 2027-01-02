import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

const reviewSchema = z.object({
  itemCode: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().min(2).max(140),
  comment: z.string().trim().min(5).max(2000),
})

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const itemCode = searchParams.get("itemCode")?.trim() || undefined
  try {
    const reviews = await getStorefront().getReviews(itemCode)
    return NextResponse.json({ reviews })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load reviews."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  }

  try {
    const parsed = reviewSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all review fields." },
        { status: 400 }
      )
    }

    const review = await getStorefront().submitReview({
      userId: session.userId,
      customerId: session.customerId,
      itemCode: parsed.data.itemCode,
      rating: parsed.data.rating as 1 | 2 | 3 | 4 | 5,
      title: parsed.data.title,
      comment: parsed.data.comment,
    })
    return NextResponse.json({ ok: true, review })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit review."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

