"use client"

import Link from "next/link"
import { X, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-gray-mid mb-4" />
        <h1 className="text-2xl font-bold font-serif mb-2">سلتك فارغة</h1>
        <p className="text-gray-mid mb-6">أضف بعض المنتجات إلى سلتك</p>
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
      <h1 className="text-2xl font-bold font-serif mb-8">سلة التسوق ({totalItems()})</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div
            key={`${item.product_id}-${item.size}-${item.color.name}`}
            className="flex gap-4 bg-card rounded-lg p-4 border border-border"
          >
            <img src={item.image} alt={item.name_ar} className="w-20 h-20 object-cover rounded-lg" />

            <div className="flex-1 min-w-0">
              <h3 className="font-medium">{item.name_ar}</h3>
              <p className="text-sm text-gray-mid">
                {item.size && <span>المقاس: {item.size}</span>}
                {item.color.name && <span> • {item.color.name}</span>}
              </p>
              <p className="text-gold font-bold mt-1">{formatPrice(item.price)}</p>

              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => updateQuantity(item.product_id, item.size, item.color.name, item.quantity - 1)}
                  className="p-1.5 border border-border rounded hover:border-gold transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-bold w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product_id, item.size, item.color.name, item.quantity + 1)}
                  className="p-1.5 border border-border rounded hover:border-gold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-left">
              <p className="font-bold text-gold">{formatPrice(item.price * item.quantity)}</p>
              <button
                onClick={() => removeItem(item.product_id, item.size, item.color.name)}
                className="text-gray-mid hover:text-red-500 transition-colors mt-2 text-sm"
              >
                <X className="w-4 h-4 inline" /> إزالة
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-lg border border-border p-6">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>المجموع الفرعي</span>
            <span className="font-bold">{formatPrice(subtotal())}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-mid">
            <span>التوصيل</span>
            <span>سيُحسب عند الدفع</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between text-lg font-bold">
            <span>الإجمالي</span>
            <span className="text-gold">{formatPrice(subtotal())}</span>
          </div>
        </div>

        <Link
          href="/checkout"
          className="block w-full bg-gold text-background text-center py-3 rounded-lg font-bold hover:bg-gold-light transition-colors mt-4"
        >
          إتمام الطلب
        </Link>

        <Link
          href="/products"
          className="block w-full text-center text-gray-mid text-sm hover:text-foreground transition-colors mt-2"
        >
          مواصلة التسوق
        </Link>
      </div>
    </div>
  )
}
