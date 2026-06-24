"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle, ArrowLeft } from "lucide-react"
import { trackPurchase } from "@/lib/pixel/browserPixel"
import { sendCAPIEvent } from "@/lib/pixel/capiEvents"
import { generateEventId, getFacebookCookies } from "@/lib/pixel/eventHelpers"

interface OrderData {
  orderNumber: string
  customerName: string
  customerPhone: string
  wilayaName: string
  items: Array<{ product_id: string; quantity: number; price: number }>
  total: number
}

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order")
  const [orderData, setOrderData] = useState<OrderData | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem("lastOrder")
    if (stored) {
      try {
        setOrderData(JSON.parse(stored))
      } catch {
        // ignore
      }
    }
  }, [])

  useEffect(() => {
    if (!orderData) return

    const eventId = generateEventId()
    const { fbp, fbc } = getFacebookCookies()
    const items = orderData.items.map((i) => ({
      id: i.product_id,
      quantity: i.quantity,
      price: i.price,
    }))

    trackPurchase(
      {
        orderId: orderData.orderNumber,
        items,
        total: orderData.total,
      },
      eventId
    )

    sendCAPIEvent({
      eventName: "Purchase",
      eventId,
      userData: {
        name: orderData.customerName,
        phone: orderData.customerPhone,
        wilaya: orderData.wilayaName,
      },
      customData: {
        order_id: orderData.orderNumber,
        content_ids: orderData.items.map((i) => i.product_id),
        contents: orderData.items.map((i) => ({
          id: i.product_id,
          quantity: i.quantity,
          item_price: i.price,
        })),
        num_items: orderData.items.reduce((s, i) => s + i.quantity, 0),
        currency: "DZD",
        value: orderData.total,
      },
      sourceUrl: window.location.href,
      fbp,
      fbc,
      userAgent: navigator.userAgent,
    })

    sessionStorage.removeItem("lastOrder")
  }, [orderData])

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-500" />
      </div>

      <h1 className="text-2xl font-bold font-serif mb-2">تم استلام طلبك بنجاح!</h1>
      <p className="text-gray-mid mb-6">سيتصل بك فريقنا قريباً لتأكيد الطلب</p>

      {orderNumber && (
        <div className="bg-card rounded-lg border border-border p-4 mb-6">
          <p className="text-sm text-gray-mid mb-1">رقم الطلب</p>
          <p className="text-2xl font-bold font-mono text-gold">{orderNumber}</p>
        </div>
      )}

      <div className="bg-card rounded-lg border border-border p-4 mb-8 text-sm text-right">
        <h3 className="font-bold mb-2">ملخص الطلب</h3>
        <p className="text-gray-mid text-xs leading-relaxed">
          ✅ سيتم مراجعة طلبك وتأكيده عبر الاتصال بك
          <br />
          💵 الدفع عند الاستلام
          <br />
          🚚 التوصيل لجميع ولايات الجزائر
        </p>
      </div>

      <div className="text-sm text-gray-mid mb-6">
        للاستفسار:{" "}
        <a href="https://wa.me/213000000000" className="text-gold hover:underline" target="_blank" rel="noopener noreferrer">
          واتساب
        </a>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gold text-background px-6 py-3 rounded-lg font-bold hover:bg-gold-light transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        العودة للمتجر
      </Link>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <p className="text-gray-mid">جاري التحميل...</p>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  )
}
