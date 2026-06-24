"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import type { Order, OrderStatus } from "@/types"

const STATUSES: { value: OrderStatus; label: string; color: string }[] = [
  { value: "pending", label: "في الانتظار", color: "bg-yellow-500/10 text-yellow-500" },
  { value: "confirmed", label: "تم التأكيد", color: "bg-blue-500/10 text-blue-500" },
  { value: "processing", label: "قيد التجهيز", color: "bg-purple-500/10 text-purple-500" },
  { value: "shipped", label: "تم الشحن", color: "bg-orange-500/10 text-orange-500" },
  { value: "delivered", label: "تم التسليم", color: "bg-green-500/10 text-green-500" },
  { value: "cancelled", label: "ملغي", color: "bg-red-500/10 text-red-500" },
  { value: "returned", label: "مرتجع", color: "bg-gray-500/10 text-gray-500" },
]

interface Props {
  order: Order
}

export default function OrderActions({ order }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState(order.status)
  const [adminNotes, setAdminNotes] = useState(order.admin_notes ?? "")
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    const { error } = await supabase
      .from("orders")
      .update({ status, admin_notes: adminNotes || null })
      .eq("id", order.id)

    if (error) {
      toast.error("حدث خطأ أثناء حفظ التغييرات")
    } else {
      toast.success("تم حفظ التغييرات")
      router.refresh()
    }
    setSaving(false)
  }

  return (
    <div className="space-y-4">
      <h3 className="font-bold">تغيير الحالة</h3>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as OrderStatus)}
        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      <div>
        <label className="block text-sm font-medium mb-1">ملاحظات داخلية</label>
        <textarea
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          rows={3}
          className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none resize-none"
          placeholder="ملاحظات لا يراها الزبون..."
        />
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-gold text-background py-2 rounded-lg font-bold text-sm hover:bg-gold-light transition-colors disabled:opacity-50"
      >
        {saving ? "جاري الحفظ..." : "حفظ"}
      </button>
    </div>
  )
}
