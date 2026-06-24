import type { Metadata } from "next"
import { Playfair_Display, DM_Sans, Tajawal, Cairo } from "next/font/google"
import "./globals.css"
import { Toaster } from "sonner"
import { createClient } from "@/lib/supabase/server"
import { FacebookPixelProvider } from "@/components/store/FacebookPixelProvider"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const tajawal = Tajawal({
  weight: ["300", "400", "500", "700", "800"],
  subsets: ["arabic"],
  variable: "--font-tajawal",
  display: "swap",
})

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "OLDEMONY — ملابس بلمسة جزائرية عصرية",
  description: "متجر OLDEMONY للملابس العصرية بلمسة جزائرية أصيلة. توصيل لجميع ولايات الجزائر مع الدفع عند الاستلام.",
  keywords: ["ملابس", "جزائر", "OLDEMONY", "موضة", "أزياء جزائرية"],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  let pixelId: string | null = null
  let pixelActive = false

  try {
    const supabase = await createClient()
    const { data: settings } = await supabase
      .from("store_settings")
      .select("fb_pixel_id, fb_pixel_active")
      .single()
    pixelId = settings?.fb_pixel_id ?? null
    pixelActive = settings?.fb_pixel_active ?? false
  } catch {
    // Pixel not configured — continue without tracking
  }

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${playfair.variable} ${dmSans.variable} ${tajawal.variable} ${cairo.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <FacebookPixelProvider pixelId={pixelId} isActive={pixelActive} />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}
