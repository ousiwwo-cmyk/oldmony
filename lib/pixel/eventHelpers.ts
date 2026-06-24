import { v4 as uuidv4 } from "uuid"

export function generateEventId(): string {
  return uuidv4()
}

export async function hashData(data: string): Promise<string> {
  const normalized = data.trim().toLowerCase()
  const encoded = new TextEncoder().encode(normalized)
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}

export function getFacebookCookies(): { fbp?: string; fbc?: string } {
  if (typeof document === "undefined") return {}

  const cookies = document.cookie.split(";").reduce(
    (acc, cookie) => {
      const [key, value] = cookie.trim().split("=")
      acc[key] = value
      return acc
    },
    {} as Record<string, string>
  )

  return {
    fbp: cookies["_fbp"],
    fbc: cookies["_fbc"],
  }
}

export function getFbcFromUrl(): string | undefined {
  if (typeof window === "undefined") return undefined
  const params = new URLSearchParams(window.location.search)
  const fbclid = params.get("fbclid")
  if (!fbclid) return undefined
  const timestamp = Math.floor(Date.now() / 1000)
  return `fb.1.${timestamp}.${fbclid}`
}
