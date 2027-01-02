import crypto from "node:crypto"
import { revalidatePath, revalidateTag } from "next/cache"
import { NextResponse } from "next/server"

function verifySignature(body: string, signatureHeader: string | null): boolean {
  const secret = process.env.ERPNEXT_WEBHOOK_SECRET
  if (!secret || !signatureHeader) return false
  const expected = `sha256=${crypto
    .createHmac("sha256", secret)
    .update(body, "utf8")
    .digest("hex")}`
  const a = Buffer.from(signatureHeader, "utf8")
  const b = Buffer.from(expected, "utf8")
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  const rawBody = await request.text()
  const sig = request.headers.get("x-ssp-signature")

  if (!verifySignature(rawBody, sig)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
  }

  try {
    const payload = JSON.parse(rawBody) as {
      doctype?: string
      name?: string
      tags?: string[]
      paths?: string[]
    }

    const tags = Array.isArray(payload.tags) ? payload.tags : []
    for (const tag of tags) {
      if (typeof tag === "string" && tag.trim()) {
        // Next.js 16 stale-while-revalidate profile keeps webhooks fast and non-blocking
        revalidateTag(tag.trim(), "max")
      }
    }

    const paths = Array.isArray(payload.paths) ? payload.paths : []
    for (const path of paths) {
      if (typeof path === "string" && path.startsWith("/")) {
        revalidatePath(path)
      }
    }

    return NextResponse.json({
      revalidated: true,
      tags,
      now: Date.now(),
    })
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
  }
}

