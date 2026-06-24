"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { trackInitiateCheckout } from "@/lib/pixel/browserPixel"
import { sendCAPIEvent } from "@/lib/pixel/capiEvents"
import { generateEventId, getFacebookCookies } from "@/lib/pixel/eventHelpers"
import CheckoutForm from "@/components/store/CheckoutForm"

export default function CheckoutPage() {
  const { items, subtotal } = useCartStore()

  useEffect(() => {
    if (items.length === 0) return

    const eventId = generateEventId()
    const { fbp, fbc } = getFacebookCookies()
    const cartItems = items.map((i) => ({
      id: i.product_id,
      quantity: i.quantity,
      price: i.price,
    }))

    trackInitiateCheckout({ items: cartItems, total: subtotal() }, eventId)

    sendCAPIEvent({
      eventName: "InitiateCheckout",
      eventId,
      customData: {
        content_ids: items.map((i) => i.product_id),
        num_items: items.reduce((s, i) => s + i.quantity, 0),
        currency: "DZD",
        value: subtotal(),
      },
      sourceUrl: window.location.href,
      fbp,
      fbc,
      userAgent: navigator.userAgent,
    })
  }, [items, subtotal])

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold font-serif mb-2">سلتك فارغة</h1>
        <p className="text-gray-mid mb-6">أضف منتجات إلى سلتك قبل إتمام الطلب</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-gold text-background px-6 py-3 rounded-lg font-bold hover:bg-gold-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          تسوق الآن
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold font-serif mb-8">إتمام الطلب</h1>
      <CheckoutForm />
    </div>
  )
}
