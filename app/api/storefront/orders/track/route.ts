import { NextResponse } from "next/server"

import { getServerSession } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const orderId = searchParams.get("id")?.trim() ?? ""
  const phone = searchParams.get("phone")?.trim() ?? ""

  if (orderId.length < 4) {
    return NextResponse.json({ error: "Order ID is required." }, { status: 400 })
  }

  try {
    const session = await getServerSession()
    const order = await getStorefront().trackOrder(
      orderId,
      phone || undefined,
      session?.customerId
    )
    if (!order) {
      return NextResponse.json({ order: null }, { status: 404 })
    }
    return NextResponse.json({ order })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to look up order."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

