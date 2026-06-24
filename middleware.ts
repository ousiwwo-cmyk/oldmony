import { type NextRequest, NextResponse } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

export async function middleware(request: NextRequest) {
  const { supabase, supabaseResponse } = await updateSession(request)

  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (request.nextUrl.pathname === "/admin/login") {
      return supabaseResponse
    }

    if (!supabase) {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }

    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: ["/admin/:path*"],
}
