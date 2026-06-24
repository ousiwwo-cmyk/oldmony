import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import StatsCard from "@/components/admin/StatsCard"
import OrdersTable from "@/components/admin/OrdersTable"
import type { Order, Product } from "@/types"

async function safeFetch<T>(fn: () => Promise<{ data: T | null }>): Promise<T> {
  try { const { data } = await fn(); return (data ?? []) as T }
  catch { return [] as T }
}

async function getStats() {
  let supabase: Awaited<ReturnType<typeof createClient>>
  try { supabase = await createClient() }
  catch { return { orders: [] as Order[], activeProducts: [] as Product[], todayOrders: [] as Order[], monthOrders: [] as Order[] } }

  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)

  const [ordersRes, productsRes, todayOrdersRes, monthOrdersRes] = await Promise.all([
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(10),
    supabase.from("products").select("*").eq("is_active", true),
    supabase.from("orders").select("*").gte("created_at", todayStart.toISOString()),
    supabase.from("orders").select("*").gte("created_at", monthStart.toISOString()),
  ])

  return {
    orders: (ordersRes.data ?? []) as Order[],
    activeProducts: (productsRes.data ?? []) as Product[],
    todayOrders: (todayOrdersRes.data ?? []) as Order[],
    monthOrders: (monthOrdersRes.data ?? []) as Order[],
  }
}

export default async function AdminDashboard() {
  const { orders, activeProducts, todayOrders, monthOrders } = await getStats()

  const monthSales = monthOrders.reduce((sum, o) => sum + Number(o.total), 0)
  const pendingOrders = orders.filter((o) => o.status === "pending")

  return (
    <div>
      <AdminHeader title="لوحة التحكم" subtitle="نظرة عامة على المتجر" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="طلبات اليوم" value={todayOrders.length} icon="📦" />
        <StatsCard title="طلبات جديدة" value={pendingOrders.length} icon="🟡" />
        <StatsCard title="مبيعات هذا الشهر" value={`${monthSales.toLocaleString()} د.ج`} icon="💰" />
        <StatsCard title="المنتجات النشطة" value={activeProducts.length} icon="👕" />
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-bold mb-4">آخر الطلبات</h2>
        <OrdersTable orders={orders} />
      </div>

      {activeProducts.filter((p) => p.stock < 5).length > 0 && (
        <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
          <h3 className="font-bold text-red-500 mb-2">⚠️ منتجات منخفضة المخزون</h3>
          <div className="space-y-1">
            {activeProducts
              .filter((p) => p.stock < 5)
              .slice(0, 5)
              .map((p) => (
                <p key={p.id} className="text-sm text-gray-mid">
                  {p.name_ar} — المخزون: <span className="text-red-500">{p.stock}</span>
                </p>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
