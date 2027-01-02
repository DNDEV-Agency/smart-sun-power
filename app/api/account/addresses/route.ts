import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

const addressSchema = z.object({
  id: z.string().optional(),
  label: z.string().trim().min(2).max(80),
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(30),
  province: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(80),
  address: z.string().trim().min(6).max(400),
  isDefault: z.boolean().optional(),
})

export async function POST(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const parsed = addressSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid address." }, { status: 400 })
    }
    const res = await getStorefront().upsertAddress(
      session.userId,
      session.customerId,
      parsed.data
    )
    return NextResponse.json({ ok: true, id: res.id })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save address."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { searchParams } = new URL(request.url)
  const addressId = searchParams.get("id")?.trim()
  if (!addressId) {
    return NextResponse.json({ error: "Address ID required." }, { status: 400 })
  }

  try {
    const res = await getStorefront().deleteAddress(
      session.userId,
      session.customerId,
      addressId
    )
    return NextResponse.json(res)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete address."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

