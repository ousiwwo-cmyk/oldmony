import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { hashData } from "@/lib/pixel/eventHelpers"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { eventName, eventId, userData, customData, sourceUrl, fbp, fbc, userAgent } = body

    const supabase = await createClient()
    const { data: settings } = await supabase
      .from("store_settings")
      .select("fb_pixel_id, fb_access_token, fb_test_event_code, fb_pixel_active")
      .single()

    if (!settings?.fb_pixel_active || !settings?.fb_pixel_id || !settings?.fb_access_token) {
      return NextResponse.json({ success: false, reason: "Pixel not configured" })
    }

    const hashedUserData: Record<string, string> = {
      country: await hashData("dz"),
    }

    if (userData?.phone) {
      const formatted = userData.phone.replace(/^0/, "213")
      hashedUserData.ph = await hashData(formatted)
    }

    if (userData?.name) {
      const parts = userData.name.trim().split(" ")
      hashedUserData.fn = await hashData(parts[0])
      if (parts[1]) hashedUserData.ln = await hashData(parts.slice(1).join(" "))
    }

    if (userData?.wilaya) {
      hashedUserData.st = await hashData(userData.wilaya)
    }

    if (fbp) hashedUserData.fbp = fbp
    if (fbc) hashedUserData.fbc = fbc

    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "0.0.0.0"

    hashedUserData.client_ip_address = clientIp
    if (userAgent) hashedUserData.client_user_agent = userAgent

    const payload: { data: object[]; test_event_code?: string } = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          event_source_url: sourceUrl || "https://oldemony.dz",
          action_source: "website",
          user_data: hashedUserData,
          custom_data: customData || {},
        },
      ],
    }

    if (settings.fb_test_event_code) {
      payload.test_event_code = settings.fb_test_event_code
    }

    const metaResponse = await fetch(
      `https://graph.facebook.com/v19.0/${settings.fb_pixel_id}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          access_token: settings.fb_access_token,
        }),
      }
    )

    const result = await metaResponse.json()

    if (!metaResponse.ok) {
      console.error("Meta CAPI Error:", result)
      return NextResponse.json({ success: false, error: result })
    }

    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error("Pixel API Route Error:", error)
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}
