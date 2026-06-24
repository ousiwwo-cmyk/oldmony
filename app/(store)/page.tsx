import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import HeroSection from "@/components/store/HeroSection"
import ProductGrid from "@/components/store/ProductGrid"
import type { Product, Category } from "@/types"

async function safeDataFetch<T>(fn: () => Promise<{ data: T | null }>): Promise<T> {
  try { const { data } = await fn(); return (data ?? []) as T }
  catch { return [] as T }
}

async function getFeaturedProducts(): Promise<Product[]> {
  return safeDataFetch(async () => {
    const supabase = await createClient()
    return supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(8)
  })
}

async function getNewProducts(): Promise<Product[]> {
  return safeDataFetch(async () => {
    const supabase = await createClient()
    return supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("is_new", true)
      .order("created_at", { ascending: false })
      .limit(8)
  })
}

async function getCategories(): Promise<Category[]> {
  return safeDataFetch(async () => {
    const supabase = await createClient()
    return supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .limit(4)
  })
}

const FEATURES = [
  { icon: "✨", title: "جودة عالية", desc: "أفضل الخامات وأحدث التصاميم" },
  { icon: "💵", title: "الدفع عند الاستلام", desc: "ادفع بعد ما تستلم الطلب" },
  { icon: "🚚", title: "توصيل سريع", desc: "لجميع ولايات الجزائر" },
  { icon: "🔄", title: "إرجاع مجاني", desc: "في حال عدم الرضا" },
]

export default async function HomePage() {
  const [featuredProducts, newProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getNewProducts(),
    getCategories(),
  ])

  return (
    <>
      <HeroSection />

      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border hover:border-gold/30 transition-all duration-300"
              >
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.name_ar}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="text-white font-bold text-sm">{cat.name_ar}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4">
        {featuredProducts.length > 0 && (
          <ProductGrid
            products={featuredProducts}
            title="أحدث الإضافات"
            link="/products"
          />
        )}

        <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-gold/10 via-gold/5 to-transparent border border-gold/20 my-8">
          <div className="p-8 md:p-12 text-center md:text-right">
            <div className="max-w-lg">
              <h2 className="text-2xl md:text-3xl font-bold font-serif mb-2">
                التوصيل لجميع الولايات
              </h2>
              <p className="text-gray-mid mb-4">🇩🇿 نوصل لكل ولايات الجزائر الـ 58</p>
              <Link
                href="/products"
                className="inline-block bg-gold text-background px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-gold-light transition-colors"
              >
                تسوق الآن
              </Link>
            </div>
          </div>
        </div>

        {newProducts.length > 0 && (
          <ProductGrid
            products={newProducts}
            title="وصل جديد"
            link="/products"
          />
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold font-serif text-center mb-10">لماذا OLDEMONY؟</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="text-center p-6 rounded-lg bg-card border border-border hover:border-gold/30 transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-gray-mid">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
