import { createClient } from "@/lib/supabase/server"
import ProductCard from "@/components/store/ProductCard"
import type { Product, Category } from "@/types"

async function getProducts(searchParams: Record<string, string>): Promise<Product[]> {
  const supabase = await createClient()
  let query = supabase
    .from("products")
    .select("*")
    .eq("is_active", true)

  if (searchParams.category) {
    query = query.eq("category_id", searchParams.category)
  }

  const sort = searchParams.sort || "newest"
  if (sort === "price_asc") query = query.order("price", { ascending: true })
  else if (sort === "price_desc") query = query.order("price", { ascending: false })
  else query = query.order("created_at", { ascending: false })

  const { data } = await query
  return (data as Product[]) ?? []
}

async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })

  return (data as Category[]) ?? []
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"]
const COLORS = [
  { name: "أسود", hex: "#000000" },
  { name: "أبيض", hex: "#FFFFFF" },
  { name: "ذهبي", hex: "#C9A84C" },
  { name: "أحمر", hex: "#CC0000" },
  { name: "أزرق", hex: "#000080" },
  { name: "بيج", hex: "#E8DCC8" },
]

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>
}) {
  const params = await searchParams
  const [products, categories] = await Promise.all([
    getProducts(params),
    getCategories(),
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-serif mb-8">المنتجات</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 shrink-0 space-y-6">
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="font-bold text-sm mb-3">الفئات</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 text-sm cursor-pointer hover:text-gold transition-colors">
                  <input type="checkbox" className="accent-gold" />
                  {cat.name_ar}
                </label>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="font-bold text-sm mb-3">المقاسات</h3>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button key={s} className="px-3 py-1 text-xs border border-border rounded hover:border-gold transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="font-bold text-sm mb-3">الألوان</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.hex}
                  className="w-7 h-7 rounded-full border-2 border-border hover:border-gold transition-colors"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-mid">{products.length} منتج</p>
            <select className="bg-card border border-border rounded-lg px-3 py-1.5 text-sm focus:border-gold focus:outline-none">
              <option value="newest">الأحدث</option>
              <option value="price_asc">السعر: من الأقل للأعلى</option>
              <option value="price_desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16 text-gray-mid">
              <p>لا توجد منتجات متاحة حالياً</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
