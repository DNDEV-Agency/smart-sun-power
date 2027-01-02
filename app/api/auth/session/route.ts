import { NextResponse } from "next/server"

import { getServerSession } from "@/lib/auth/session"
import { getStorefrontSource } from "@/lib/storefront"

export async function GET() {
  const session = await getServerSession()
  return NextResponse.json({
    session,
    source: getStorefrontSource(),
  })
}

