import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const [ordersRes, productsRes, todayOrdersRes, monthOrdersRes] = await Promise.all([
    supabase.from("orders").select("*").order("created_at", { ascending: false }),
    supabase.from("products").select("*").eq("is_active", true),
    supabase
      .from("orders")
      .select("*")
      .gte("created_at", new Date(new Date().setHours(0, 0, 0, 0)).toISOString()),
    supabase
      .from("orders")
      .select("*")
      .gte("created_at", new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
  ])

  return NextResponse.json({
    orders: ordersRes.data ?? [],
    activeProducts: productsRes.data ?? [],
    todayOrders: todayOrdersRes.data ?? [],
    monthOrders: monthOrdersRes.data ?? [],
  })
}
