import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import { formatPrice } from "@/lib/utils"
import type { Order } from "@/types"
import OrderActions from "./OrderActions"

async function getOrder(id: string): Promise<Order | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase.from("orders").select("*").eq("id", id).single()
    return data as Order | null
  } catch {
    return null
  }
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = await getOrder(id)

  if (!order) notFound()

  return (
    <div>
      <AdminHeader
        title={`الطلب ${order.order_number}`}
        subtitle={`تاريخ: ${new Date(order.created_at).toLocaleDateString("ar-DZ")}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold mb-3">معلومات الزبون</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-mid text-xs">الاسم</p>
                <p>{order.customer_name}</p>
              </div>
              <div>
                <p className="text-gray-mid text-xs">الهاتف</p>
                <p dir="ltr">{order.customer_phone}</p>
              </div>
              {order.customer_phone2 && (
                <div>
                  <p className="text-gray-mid text-xs">هاتف ثانٍ</p>
                  <p dir="ltr">{order.customer_phone2}</p>
                </div>
              )}
              <div>
                <p className="text-gray-mid text-xs">الولاية</p>
                <p>{order.wilaya_name}</p>
              </div>
              <div>
                <p className="text-gray-mid text-xs">البلدية</p>
                <p>{order.commune}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-mid text-xs">العنوان</p>
                <p>{order.address_details}</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold mb-3">المنتجات المطلوبة</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-right p-2 font-medium text-gray-mid">المنتج</th>
                  <th className="text-right p-2 font-medium text-gray-mid">المقاس</th>
                  <th className="text-right p-2 font-medium text-gray-mid">اللون</th>
                  <th className="text-right p-2 font-medium text-gray-mid">الكمية</th>
                  <th className="text-right p-2 font-medium text-gray-mid">السعر</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, i) => (
                  <tr key={i} className="border-b border-border">
                    <td className="p-2">{item.name}</td>
                    <td className="p-2">{item.size}</td>
                    <td className="p-2">{item.color}</td>
                    <td className="p-2">{item.quantity}</td>
                    <td className="p-2 text-gold">{formatPrice(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {order.notes && (
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-bold mb-2">ملاحظات الزبون</h3>
              <p className="text-sm text-gray-mid">{order.notes}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold mb-3">المالية</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-mid">المجموع الفرعي</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-mid">التوصيل</span>
                <span>{formatPrice(order.shipping_price)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                <span>الإجمالي</span>
                <span className="text-gold">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <OrderActions order={order} />
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="font-bold mb-3">إجراءات سريعة</h3>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${order.customer_phone}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/10 text-blue-500 text-sm hover:bg-blue-500/20 transition-colors"
              >
                📞 اتصل بـ {order.customer_name}
              </a>
              <a
                href={`https://wa.me/213${order.customer_phone.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 text-green-500 text-sm hover:bg-green-500/20 transition-colors"
              >
                💬 واتساب
              </a>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gold/10 text-gold text-sm hover:bg-gold/20 transition-colors text-right"
              >
                🖨️ طباعة الطلب
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
