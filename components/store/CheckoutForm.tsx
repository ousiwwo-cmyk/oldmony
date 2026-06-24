"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { checkoutSchema, type CheckoutFormData } from "@/lib/validations"
import { useCartStore } from "@/store/cartStore"
import { formatPrice } from "@/lib/utils"
import { createClient } from "@/lib/supabase/client"
import WilayaSelector from "./WilayaSelector"

export default function CheckoutForm() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCartStore()
  const [shipping, setShipping] = useState<{ id: number; name: string; price: number } | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  })

  const total = subtotal() + (shipping?.price ?? 0)

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast.error("سلتك فارغة")
      return
    }
    if (!shipping) {
      toast.error("الرجاء اختيار الولاية")
      return
    }

    setSubmitting(true)

    try {
      const supabase = createClient()

      const { count } = await supabase
        .from("orders")
        .select("id", { count: "exact", head: true })

      const orderNumber = `OLD-${new Date().getFullYear()}-${String((count ?? 0) + 1).padStart(4, "0")}`

      const { error } = await supabase.from("orders").insert({
        order_number: orderNumber,
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_phone2: data.customer_phone2 || null,
        wilaya_id: shipping.id,
        wilaya_name: shipping.name,
        commune: data.commune,
        address_details: data.address_details,
        items: items.map((i) => ({
          product_id: i.product_id,
          name: i.name_ar,
          size: i.size,
          color: i.color.name,
          quantity: i.quantity,
          price: i.price,
        })),
        subtotal: subtotal(),
        shipping_price: shipping.price,
        total,
        notes: data.notes || null,
        status: "pending",
      })

      if (error) throw error

      sessionStorage.setItem("lastOrder", JSON.stringify({
        orderNumber,
        customerName: data.customer_name,
        customerPhone: data.customer_phone,
        wilayaName: shipping.name,
        items: items.map((i) => ({
          product_id: i.product_id,
          quantity: i.quantity,
          price: i.price,
        })),
        total,
      }))

      clearCart()

      router.push(`/order-success?order=${orderNumber}`)
    } catch (err) {
      toast.error("حدث خطأ أثناء تقديم الطلب. حاول مرة أخرى.")
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-bold text-lg">المعلومات الشخصية</h3>

        <div>
          <label className="block text-sm font-medium mb-1">الاسم الكامل *</label>
          <input
            {...register("customer_name")}
            className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="اسمك الكامل"
          />
          {errors.customer_name && (
            <p className="text-red-500 text-xs mt-1">{errors.customer_name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">رقم الهاتف *</label>
          <input
            {...register("customer_phone")}
            className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="05XXXXXXXX"
            dir="ltr"
          />
          {errors.customer_phone && (
            <p className="text-red-500 text-xs mt-1">{errors.customer_phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">رقم هاتف ثانٍ (اختياري)</label>
          <input
            {...register("customer_phone2")}
            className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="05XXXXXXXX"
            dir="ltr"
          />
          {errors.customer_phone2 && (
            <p className="text-red-500 text-xs mt-1">{errors.customer_phone2.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">عنوان التوصيل</h3>

        <WilayaSelector
          value={shipping?.id ?? null}
          onChange={(w) => {
            setShipping(w)
            setValue("wilaya_id", w?.id ?? 0, { shouldValidate: true })
          }}
          error={errors.wilaya_id?.message}
        />

        <div>
          <label className="block text-sm font-medium mb-1">البلدية / الدائرة *</label>
          <input
            {...register("commune")}
            className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
            placeholder="البلدية"
          />
          {errors.commune && (
            <p className="text-red-500 text-xs mt-1">{errors.commune.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">تفاصيل العنوان *</label>
          <textarea
            {...register("address_details")}
            className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors resize-none"
            rows={3}
            placeholder="الحي، الشارع، رقم البناية، الطابق..."
          />
          {errors.address_details && (
            <p className="text-red-500 text-xs mt-1">{errors.address_details.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">ملاحظات (اختياري)</label>
        <textarea
          {...register("notes")}
          className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors resize-none"
          rows={2}
          placeholder="أي ملاحظات إضافية..."
        />
      </div>

      <div className="bg-card rounded-lg border border-border p-4 space-y-2">
        <h3 className="font-bold mb-2">ملخص الطلب</h3>

        <div className="max-h-40 overflow-y-auto space-y-2">
          {items.map((item) => (
            <div key={`${item.product_id}-${item.size}-${item.color.name}`} className="flex justify-between text-sm">
              <span className="truncate">
                {item.name_ar} × {item.quantity}
              </span>
              <span className="text-gold">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-2 mt-2 space-y-1">
          <div className="flex justify-between text-sm">
            <span>المجموع الفرعي</span>
            <span>{formatPrice(subtotal())}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>التوصيل</span>
            <span>{shipping ? formatPrice(shipping.price) : "—"}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
            <span>الإجمالي</span>
            <span className="text-gold">{formatPrice(total)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-mid mt-2">💵 الدفع عند الاستلام</p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gold text-background py-3.5 rounded-lg font-bold hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        {submitting ? "جاري التقديم..." : "✅ تأكيد الطلب"}
      </button>
    </form>
  )
}
