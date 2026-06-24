"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { X, Plus } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { generateSlug } from "@/lib/utils"
import type { Product, Category } from "@/types"

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"]

interface Props {
  product?: Product | null
  categories: Category[]
}

export default function ProductForm({ product, categories }: Props) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [nameAr, setNameAr] = useState(product?.name_ar ?? "")
  const [nameFr, setNameFr] = useState(product?.name_fr ?? "")
  const [slug, setSlug] = useState(product?.slug ?? "")
  const [descriptionAr, setDescriptionAr] = useState(product?.description_ar ?? "")
  const [descriptionFr, setDescriptionFr] = useState(product?.description_fr ?? "")
  const [price, setPrice] = useState(product?.price?.toString() ?? "")
  const [oldPrice, setOldPrice] = useState(product?.old_price?.toString() ?? "")
  const [categoryId, setCategoryId] = useState(product?.category_id ?? "")
  const [stock, setStock] = useState(product?.stock?.toString() ?? "0")
  const [selectedSizes, setSelectedSizes] = useState<string[]>(product?.sizes ?? [])
  const [colors, setColors] = useState<{ name: string; hex: string }[]>(product?.colors ?? [])
  const [colorName, setColorName] = useState("")
  const [colorHex, setColorHex] = useState("#000000")
  const [images, setImages] = useState<string[]>(product?.images ?? [])
  const [isActive, setIsActive] = useState(product?.is_active ?? true)
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false)
  const [isNew, setIsNew] = useState(product?.is_new ?? false)
  const [isSale, setIsSale] = useState(product?.is_sale ?? false)

  const handleNameArChange = (val: string) => {
    setNameAr(val)
    if (!product) setSlug(generateSlug(val))
  }

  const addColor = () => {
    if (colorName && colorHex) {
      setColors([...colors, { name: colorName, hex: colorHex }])
      setColorName("")
      setColorHex("#000000")
    }
  }

  const removeColor = (i: number) => {
    setColors(colors.filter((_, idx) => idx !== i))
  }

  const addImage = () => {
    setImages([...images, ""])
  }

  const updateImage = (i: number, val: string) => {
    const newImages = [...images]
    newImages[i] = val
    setImages(newImages)
  }

  const removeImage = (i: number) => {
    setImages(images.filter((_, idx) => idx !== i))
  }

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const supabase = createClient()
    const data = {
      name_ar: nameAr,
      name_fr: nameFr || null,
      slug,
      description_ar: descriptionAr || null,
      description_fr: descriptionFr || null,
      price: Number(price),
      old_price: oldPrice ? Number(oldPrice) : null,
      category_id: categoryId || null,
      sizes: selectedSizes,
      colors,
      stock: Number(stock),
      is_active: isActive,
      is_featured: isFeatured,
      is_new: isNew,
      is_sale: isSale,
      images,
    }

    let error
    if (product) {
      const res = await supabase.from("products").update(data).eq("id", product.id)
      error = res.error
    } else {
      const res = await supabase.from("products").insert(data)
      error = res.error
    }

    if (error) {
      toast.error(error.message)
    } else {
      toast.success(product ? "تم تحديث المنتج" : "تم إضافة المنتج")
      router.push("/admin/products")
      router.refresh()
    }

    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h2 className="font-bold text-lg">معلومات أساسية</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">اسم المنتج عربي *</label>
            <input
              value={nameAr}
              onChange={(e) => handleNameArChange(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">اسم المنتج فرنسي</label>
            <input
              value={nameFr}
              onChange={(e) => setNameFr(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none font-mono text-xs"
            dir="ltr"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">الفئة</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            >
              <option value="">بدون فئة</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name_ar}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">السعر الحالي * (دج)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min={0}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">السعر القديم (دج)</label>
            <input
              type="number"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              min={0}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
              dir="ltr"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">وصف المنتج عربي</label>
          <textarea
            value={descriptionAr}
            onChange={(e) => setDescriptionAr(e.target.value)}
            rows={3}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">وصف المنتج فرنسي</label>
          <textarea
            value={descriptionFr}
            onChange={(e) => setDescriptionFr(e.target.value)}
            rows={3}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none resize-none"
          />
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h2 className="font-bold text-lg">المخزون والخصائص</h2>

        <div>
          <label className="block text-sm font-medium mb-1">الكمية في المخزون *</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            min={0}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            dir="ltr"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">المقاسات المتاحة</label>
          <div className="flex flex-wrap gap-2">
            {ALL_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${
                  selectedSizes.includes(size)
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border hover:border-gold"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">الألوان</label>
          <div className="flex gap-2 mb-2">
            <input
              value={colorName}
              onChange={(e) => setColorName(e.target.value)}
              placeholder="اسم اللون"
              className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <input
              type="color"
              value={colorHex}
              onChange={(e) => setColorHex(e.target.value)}
              className="w-10 h-10 rounded cursor-pointer"
            />
            <button
              type="button"
              onClick={addColor}
              className="p-2 bg-gold text-background rounded-lg hover:bg-gold-light transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-1 bg-background border border-border rounded-lg px-2 py-1">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: c.hex }} />
                <span className="text-xs">{c.name}</span>
                <button type="button" onClick={() => removeColor(i)} className="text-gray-mid hover:text-red-500">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h2 className="font-bold text-lg">الصور</h2>
        <p className="text-xs text-gray-mid">أضف روابط الصور (الأولى = الرئيسية)</p>

        {images.map((img, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={img}
              onChange={(e) => updateImage(i, e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-gold focus:outline-none font-mono text-xs"
              dir="ltr"
            />
            <button type="button" onClick={() => removeImage(i)} className="p-2 text-gray-mid hover:text-red-500">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addImage}
          className="flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors"
        >
          <Plus className="w-4 h-4" /> إضافة صورة
        </button>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <h2 className="font-bold text-lg">الإعدادات</h2>

        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="accent-gold" />
            <span className="text-sm">منتج نشط</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="accent-gold" />
            <span className="text-sm">منتج مميز (الصفحة الرئيسية)</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} className="accent-gold" />
            <span className="text-sm">وصل جديد</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={isSale} onChange={(e) => setIsSale(e.target.checked)} className="accent-gold" />
            <span className="text-sm">في التخفيض</span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gold text-background py-3 rounded-lg font-bold hover:bg-gold-light transition-colors disabled:opacity-50"
      >
        {submitting ? "جاري الحفظ..." : product ? "حفظ التعديلات" : "إضافة المنتج"}
      </button>
    </form>
  )
}
