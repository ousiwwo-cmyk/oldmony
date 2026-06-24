"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Plus, X, GripVertical } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { generateSlug } from "@/lib/utils"
import type { Category } from "@/types"

interface Props {
  initialCategories: Category[]
}

export default function CategoryManager({ initialCategories }: Props) {
  const router = useRouter()
  const [categories, setCategories] = useState(initialCategories)
  const [newNameAr, setNewNameAr] = useState("")
  const [newNameFr, setNewNameFr] = useState("")
  const [newImage, setNewImage] = useState("")
  const [sortOrder, setSortOrder] = useState(categories.length + 1)
  const [editingId, setEditingId] = useState<string | null>(null)

  const addCategory = async () => {
    if (!newNameAr) return

    const supabase = createClient()
    const slug = generateSlug(newNameAr)

    const { error } = await supabase.from("categories").insert({
      name_ar: newNameAr,
      name_fr: newNameFr || null,
      slug,
      image: newImage || null,
      sort_order: sortOrder,
      is_active: true,
    })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success("تمت إضافة الفئة")
      setNewNameAr("")
      setNewNameFr("")
      setNewImage("")
      setSortOrder(sortOrder + 1)
      router.refresh()
    }
  }

  const toggleActive = async (cat: Category) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("categories")
      .update({ is_active: !cat.is_active })
      .eq("id", cat.id)

    if (error) toast.error(error.message)
    else {
      toast.success("تم تحديث الحالة")
      router.refresh()
    }
  }

  const deleteCategory = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase.from("categories").delete().eq("id", id)

    if (error) toast.error(error.message)
    else {
      toast.success("تم حذف الفئة")
      router.refresh()
    }
  }

  const updateSortOrder = async (id: string, order: number) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("categories")
      .update({ sort_order: order })
      .eq("id", id)

    if (error) toast.error(error.message)
    else router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="font-bold mb-4">إضافة فئة جديدة</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            value={newNameAr}
            onChange={(e) => setNewNameAr(e.target.value)}
            placeholder="اسم الفئة عربي *"
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
          <input
            value={newNameFr}
            onChange={(e) => setNewNameFr(e.target.value)}
            placeholder="اسم الفئة فرنسي"
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
          <input
            value={newImage}
            onChange={(e) => setNewImage(e.target.value)}
            placeholder="رابط الصورة"
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
          <button
            onClick={addCategory}
            className="flex items-center justify-center gap-2 bg-gold text-background py-2 rounded-lg font-bold text-sm hover:bg-gold-light transition-colors"
          >
            <Plus className="w-4 h-4" /> إضافة
          </button>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-right p-3 font-medium text-gray-mid w-8"></th>
              <th className="text-right p-3 font-medium text-gray-mid">الاسم</th>
              <th className="text-right p-3 font-medium text-gray-mid">Slug</th>
              <th className="text-right p-3 font-medium text-gray-mid">الترتيب</th>
              <th className="text-right p-3 font-medium text-gray-mid">الحالة</th>
              <th className="text-center p-3 font-medium text-gray-mid">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-border hover:bg-card-hover transition-colors">
                <td className="p-3"><GripVertical className="w-4 h-4 text-gray-mid" /></td>
                <td className="p-3">
                  <p>{cat.name_ar}</p>
                  {cat.name_fr && <p className="text-xs text-gray-mid">{cat.name_fr}</p>}
                </td>
                <td className="p-3 text-xs font-mono text-gray-mid">{cat.slug}</td>
                <td className="p-3">
                  <input
                    type="number"
                    value={cat.sort_order}
                    onChange={(e) => updateSortOrder(cat.id, Number(e.target.value))}
                    className="w-16 bg-background border border-border rounded px-2 py-1 text-xs text-center"
                  />
                </td>
                <td className="p-3">
                  <button
                    onClick={() => toggleActive(cat)}
                    className={`px-2 py-0.5 rounded text-xs ${
                      cat.is_active
                        ? "bg-green-500/10 text-green-500"
                        : "bg-gray-500/10 text-gray-500"
                    }`}
                  >
                    {cat.is_active ? "نشط" : "غير نشط"}
                  </button>
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="text-gray-mid hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4 inline" /> حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
