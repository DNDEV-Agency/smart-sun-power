import { NextResponse } from "next/server"

import { getServerSession } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

export async function GET() {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const overview = await getStorefront().getAccountOverview(
      session.userId,
      session.customerId
    )
    return NextResponse.json(overview)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load account."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

