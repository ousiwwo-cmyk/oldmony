"use client"

import { useEffect } from "react"
import Link from "next/link"
import { X, Minus, Plus, ShoppingBag } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { formatPrice } from "@/lib/utils"

interface Props {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCartStore()

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />
      )}

      <div className={`fixed top-0 left-0 h-full w-full max-w-md bg-background border-l border-border z-50 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-bold text-lg">سلة التسوق ({totalItems()})</h2>
          <button onClick={onClose} className="p-1 hover:text-gold transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4 text-gray-mid">
            <ShoppingBag className="w-12 h-12" />
            <p>سلتك فارغة</p>
            <Link href="/products" onClick={onClose} className="text-gold text-sm hover:underline">
              تسوق الآن
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ height: "calc(100% - 180px)" }}>
              {items.map((item) => (
                <div key={`${item.product_id}-${item.size}-${item.color.name}`} className="flex gap-3 bg-card rounded-lg p-3 border border-border">
                  <img src={item.image} alt={item.name_ar} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate">{item.name_ar}</h4>
                    <p className="text-xs text-gray-mid">
                      {item.size && <span>المقاس: {item.size}</span>}
                      {item.color.name && <span> • {item.color.name}</span>}
                    </p>
                    <p className="text-gold text-sm font-bold mt-1">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product_id, item.size, item.color.name, item.quantity - 1)}
                        className="p-1 border border-border rounded hover:border-gold transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product_id, item.size, item.color.name, item.quantity + 1)}
                        className="p-1 border border-border rounded hover:border-gold transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product_id, item.size, item.color.name)}
                    className="text-gray-mid hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span>المجموع الفرعي</span>
                <span className="font-bold">{formatPrice(subtotal())}</span>
              </div>
              <p className="text-xs text-gray-mid">سيُحسب سعر التوصيل بعد اختيار الولاية</p>
              <Link
                href="/checkout"
                onClick={onClose}
                className="block w-full bg-gold text-background text-center py-3 rounded-lg font-bold hover:bg-gold-light transition-colors text-sm"
              >
                إتمام الطلب
              </Link>
              <button
                onClick={onClose}
                className="block w-full text-gray-mid text-sm text-center hover:text-foreground transition-colors"
              >
                مواصلة التسوق
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
