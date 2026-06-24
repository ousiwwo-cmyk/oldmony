import type { PixelCustomData } from "./types"

interface SendCAPIEventOptions {
  eventName: string
  eventId: string
  userData?: { name?: string; phone?: string; wilaya?: string }
  customData?: PixelCustomData
  sourceUrl?: string
  fbp?: string
  fbc?: string
  clientIp?: string
  userAgent?: string
}

export async function sendCAPIEvent(options: SendCAPIEventOptions): Promise<void> {
  try {
    await fetch("/api/pixel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(options),
    })
  } catch (error) {
    console.error("CAPI Event failed:", error)
  }
}
