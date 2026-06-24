import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import { formatPrice } from "@/lib/utils"
import type { Order } from "@/types"

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-500",
  confirmed: "bg-blue-500/10 text-blue-500",
  processing: "bg-purple-500/10 text-purple-500",
  shipped: "bg-orange-500/10 text-orange-500",
  delivered: "bg-green-500/10 text-green-500",
  cancelled: "bg-red-500/10 text-red-500",
  returned: "bg-gray-500/10 text-gray-500",
}

const STATUS_LABELS: Record<string, string> = {
  pending: "في الانتظار",
  confirmed: "تم التأكيد",
  processing: "قيد التجهيز",
  shipped: "تم الشحن",
  delivered: "تم التسليم",
  cancelled: "ملغي",
  returned: "مرتجع",
}

async function getOrders(): Promise<Order[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
    return (data as Order[]) ?? []
  } catch {
    return []
  }
}

export default async function AdminOrdersPage() {
  const orders = await getOrders()

  return (
    <div>
      <AdminHeader title="الطلبات" subtitle={`${orders.length} طلب`} />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right p-3 font-medium text-gray-mid">رقم الطلب</th>
                <th className="text-right p-3 font-medium text-gray-mid">الزبون</th>
                <th className="text-right p-3 font-medium text-gray-mid">الهاتف</th>
                <th className="text-right p-3 font-medium text-gray-mid">الولاية</th>
                <th className="text-right p-3 font-medium text-gray-mid">المبلغ</th>
                <th className="text-right p-3 font-medium text-gray-mid">الحالة</th>
                <th className="text-right p-3 font-medium text-gray-mid">التاريخ</th>
                <th className="text-center p-3 font-medium text-gray-mid">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-card-hover transition-colors">
                  <td className="p-3 font-mono text-xs">{order.order_number}</td>
                  <td className="p-3">{order.customer_name}</td>
                  <td className="p-3 text-xs" dir="ltr">{order.customer_phone}</td>
                  <td className="p-3 text-gray-mid">{order.wilaya_name}</td>
                  <td className="p-3 text-gold font-bold">{formatPrice(order.total)}</td>
                  <td className="p-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${STATUS_STYLES[order.status]}`}>
                      {STATUS_LABELS[order.status]}
                    </span>
                  </td>
                  <td className="p-3 text-gray-mid text-xs">
                    {new Date(order.created_at).toLocaleDateString("ar-DZ")}
                  </td>
                  <td className="p-3 text-center">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-gold hover:text-gold-light transition-colors text-xs"
                    >
                      عرض
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
