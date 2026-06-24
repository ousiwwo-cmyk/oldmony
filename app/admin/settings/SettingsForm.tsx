"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import type { StoreSettings } from "@/types"

interface Props {
  settings?: StoreSettings | null
}

export default function SettingsForm({ settings }: Props) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    store_name_ar: settings?.store_name_ar ?? "أولدموني",
    store_name_en: settings?.store_name_en ?? "OLDEMONY",
    store_phone: settings?.store_phone ?? "",
    store_email: settings?.store_email ?? "",
    store_instagram: settings?.store_instagram ?? "",
    store_facebook: settings?.store_facebook ?? "",
    store_address: settings?.store_address ?? "",
    announcement_text: settings?.announcement_text ?? "",
    announcement_active: settings?.announcement_active ?? true,
    free_shipping_threshold: settings?.free_shipping_threshold
      ? String(settings.free_shipping_threshold)
      : "",
    meta_title: settings?.meta_title ?? "",
    meta_description: settings?.meta_description ?? "",
    fb_pixel_id: settings?.fb_pixel_id ?? "",
    fb_access_token: settings?.fb_access_token ?? "",
    fb_test_event_code: settings?.fb_test_event_code ?? "",
    fb_pixel_active: settings?.fb_pixel_active ?? false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const supabase = createClient()
    const data = {
      ...form,
      free_shipping_threshold: form.free_shipping_threshold
        ? Number(form.free_shipping_threshold)
        : null,
    }

    let error
    if (settings) {
      const res = await supabase.from("store_settings").update(data).eq("id", 1)
      error = res.error
    } else {
      const res = await supabase.from("store_settings").insert({ id: 1, ...data })
      error = res.error
    }

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("تم حفظ الإعدادات")
      router.refresh()
    }

    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">معلومات المتجر</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">اسم المتجر عربي</label>
            <input
              value={form.store_name_ar}
              onChange={(e) => setForm({ ...form, store_name_ar: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Store name (English)</label>
            <input
              value={form.store_name_en}
              onChange={(e) => setForm({ ...form, store_name_en: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">رقم الهاتف</label>
            <input
              value={form.store_phone}
              onChange={(e) => setForm({ ...form, store_phone: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
            <input
              type="email"
              value={form.store_email}
              onChange={(e) => setForm({ ...form, store_email: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">العنوان</label>
          <input
            value={form.store_address}
            onChange={(e) => setForm({ ...form, store_address: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">الشبكات الاجتماعية</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">رابط Instagram</label>
            <input
              value={form.store_instagram}
              onChange={(e) => setForm({ ...form, store_instagram: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">رابط Facebook</label>
            <input
              value={form.store_facebook}
              onChange={(e) => setForm({ ...form, store_facebook: e.target.value })}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">الشريط الإعلاني</h3>
        <div>
          <label className="block text-sm font-medium mb-1">نص الإعلان</label>
          <textarea
            value={form.announcement_text}
            onChange={(e) => setForm({ ...form, announcement_text: e.target.value })}
            rows={2}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none resize-none"
          />
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.announcement_active}
            onChange={(e) => setForm({ ...form, announcement_active: e.target.checked })}
            className="accent-gold"
          />
          <span className="text-sm">تفعيل الشريط الإعلاني</span>
        </label>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">التوصيل</h3>
        <div>
          <label className="block text-sm font-medium mb-1">حد التوصيل المجاني (دج)</label>
          <input
            type="number"
            value={form.free_shipping_threshold}
            onChange={(e) => setForm({ ...form, free_shipping_threshold: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            placeholder="اتركه فارغاً إن لم ترد التوصيل المجاني"
            dir="ltr"
          />
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">SEO</h3>
        <div>
          <label className="block text-sm font-medium mb-1">عنوان الصفحة (Meta Title)</label>
          <input
            value={form.meta_title}
            onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">وصف المتجر (Meta Description)</label>
          <textarea
            value={form.meta_description}
            onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
            rows={2}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none resize-none"
          />
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h3 className="font-bold text-lg">📡 إعدادات Facebook Pixel</h3>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.fb_pixel_active}
            onChange={(e) => setForm({ ...form, fb_pixel_active: e.target.checked })}
            className="accent-gold"
          />
          <span className="text-sm">تفعيل Facebook Pixel</span>
        </label>

        <div>
          <label className="block text-sm font-medium mb-1">Pixel ID *</label>
          <input
            value={form.fb_pixel_id}
            onChange={(e) => setForm({ ...form, fb_pixel_id: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none font-mono text-xs"
            placeholder="1234567890123456"
            dir="ltr"
          />
          <p className="text-xs text-gray-mid mt-1">
            ℹ️ تجده في: Meta Business Suite → Events Manager → الـ Pixel → Settings
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Access Token (Conversions API) *</label>
          <input
            type="password"
            value={form.fb_access_token}
            onChange={(e) => setForm({ ...form, fb_access_token: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none font-mono text-xs"
            dir="ltr"
          />
          <p className="text-xs text-gray-mid mt-1">
            ℹ️ تجده في: Events Manager → Settings → Conversions API → Generate Access Token
          </p>
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3 mt-2">
            <p className="text-xs text-red-500">
              ⚠️ Access Token سري — لا تشاركه مع أحد. يُرسل الأحداث من السيرفر مباشرة لـ Facebook بدون المرور بالمتصفح.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Test Event Code (اختياري)</label>
          <input
            value={form.fb_test_event_code}
            onChange={(e) => setForm({ ...form, fb_test_event_code: e.target.value })}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none font-mono text-xs"
            placeholder="TEST12345"
            dir="ltr"
          />
          <p className="text-xs text-gray-mid mt-1">
            ℹ️ فعّله فقط أثناء الاختبار عبر Meta Events Manager. أفرغه في الإنتاج.
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gold text-background py-3 rounded-lg font-bold hover:bg-gold-light transition-colors disabled:opacity-50"
      >
        {submitting ? "جاري الحفظ..." : "حفظ الإعدادات"}
      </button>
    </form>
  )
}
