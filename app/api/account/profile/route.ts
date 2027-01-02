import { NextResponse } from "next/server"
import { z } from "zod"

import { getServerSession, setSessionCookie } from "@/lib/auth/session"
import { getStorefront } from "@/lib/storefront"

const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  phone: z.string().trim().max(30).optional(),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().max(80).optional(),
  province: z.string().trim().max(80).optional(),
})

export async function PATCH(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const parsed = profileSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile data." }, { status: 400 })
    }

    const res = await getStorefront().updateProfile(
      session.userId,
      session.customerId,
      {
        ...parsed.data,
        email: parsed.data.email || undefined,
      }
    )

    await setSessionCookie({
      ...session,
      fullName: parsed.data.fullName ?? session.fullName,
      phone: parsed.data.phone ?? session.phone,
      email: parsed.data.email ?? session.email,
    })

    return NextResponse.json(res)
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update profile."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

