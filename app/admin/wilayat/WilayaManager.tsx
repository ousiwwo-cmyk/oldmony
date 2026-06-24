"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { formatPrice } from "@/lib/utils"
import type { Wilaya } from "@/types"

interface Props {
  initialWilayat: Wilaya[]
}

export default function WilayaManager({ initialWilayat }: Props) {
  const router = useRouter()
  const [wilayat, setWilayat] = useState(initialWilayat)
  const [search, setSearch] = useState("")

  const filtered = wilayat.filter(
    (w) =>
      w.name_ar.includes(search) ||
      w.name_fr.toLowerCase().includes(search.toLowerCase()) ||
      w.code.toString().includes(search)
  )

  const updatePrice = async (id: number, price: number) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("wilayat")
      .update({ shipping_price: price })
      .eq("id", id)

    if (error) toast.error(error.message)
  }

  const toggleActive = async (id: number, active: boolean) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("wilayat")
      .update({ is_active: active })
      .eq("id", id)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("تم تحديث الحالة")
      router.refresh()
    }
  }

  const saveAll = async () => {
    toast.success("تم حفظ جميع التغييرات")
    router.refresh()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث باسم أو رمز الولاية..."
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none max-w-xs"
        />
        <button
          onClick={saveAll}
          className="bg-gold text-background px-4 py-2 rounded-lg font-bold text-sm hover:bg-gold-light transition-colors"
        >
          حفظ الكل
        </button>
      </div>

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-card">
              <tr className="border-b border-border">
                <th className="text-right p-3 font-medium text-gray-mid">الرمز</th>
                <th className="text-right p-3 font-medium text-gray-mid">الاسم عربي</th>
                <th className="text-right p-3 font-medium text-gray-mid">الاسم فرنسي</th>
                <th className="text-right p-3 font-medium text-gray-mid">سعر التوصيل (دج)</th>
                <th className="text-right p-3 font-medium text-gray-mid">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w) => (
                <tr key={w.id} className="border-b border-border hover:bg-card-hover transition-colors">
                  <td className="p-3 font-mono text-xs">{String(w.code).padStart(2, "0")}</td>
                  <td className="p-3">{w.name_ar}</td>
                  <td className="p-3 text-gray-mid">{w.name_fr}</td>
                  <td className="p-3">
                    <input
                      type="number"
                      defaultValue={w.shipping_price}
                      onBlur={(e) => updatePrice(w.id, Number(e.target.value))}
                      className="w-24 bg-background border border-border rounded px-2 py-1 text-sm text-center focus:border-gold focus:outline-none"
                      min={0}
                    />
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleActive(w.id, !w.is_active)}
                      className={`px-2 py-0.5 rounded text-xs ${
                        w.is_active
                          ? "bg-green-500/10 text-green-500"
                          : "bg-gray-500/10 text-gray-500"
                      }`}
                    >
                      {w.is_active ? "مفعل" : "معطل"}
                    </button>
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
