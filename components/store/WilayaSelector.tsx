"use client"

import { WILAYAT } from "@/lib/wilayat"
import { formatPrice } from "@/lib/utils"

interface Props {
  value: number | null
  onChange: (wilaya: { id: number; name: string; price: number } | null) => void
  error?: string
}

export default function WilayaSelector({ value, onChange, error }: Props) {
  const selected = WILAYAT.find((w) => w.code === value)

  return (
    <div>
      <label className="block text-sm font-medium mb-1">الولاية *</label>
      <select
        value={value ?? ""}
        onChange={(e) => {
          const code = Number(e.target.value)
          if (code) {
            const wilaya = WILAYAT.find((w) => w.code === code)
            if (wilaya) {
              onChange({ id: code, name: wilaya.name_ar, price: wilaya.price })
            }
          } else {
            onChange(null)
          }
        }}
        className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
      >
        <option value="">اختر الولاية</option>
        {WILAYAT.filter((w) => w.name_ar).map((w) => (
          <option key={w.code} value={w.code}>
            {w.code} - {w.name_ar}
          </option>
        ))}
      </select>
      {selected && (
        <p className="text-xs text-gray-mid mt-1">
          سعر التوصيل: {formatPrice(selected.price)}
        </p>
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}
