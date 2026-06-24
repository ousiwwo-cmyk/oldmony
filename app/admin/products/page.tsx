import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import { formatPrice } from "@/lib/utils"
import type { Product } from "@/types"

async function getProducts(): Promise<Product[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
    return (data as Product[]) ?? []
  } catch {
    return []
  }
}

export default async function AdminProductsPage() {
  const products = await getProducts()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <AdminHeader title="المنتجات" subtitle={`${products.length} منتج`} />
        <Link
          href="/admin/products/new"
          className="bg-gold text-background px-4 py-2 rounded-lg font-bold text-sm hover:bg-gold-light transition-colors"
        >
          + إضافة منتج
        </Link>
      </div>

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right p-3 font-medium text-gray-mid w-12">صورة</th>
                <th className="text-right p-3 font-medium text-gray-mid">الاسم</th>
                <th className="text-right p-3 font-medium text-gray-mid">السعر</th>
                <th className="text-right p-3 font-medium text-gray-mid">المخزون</th>
                <th className="text-right p-3 font-medium text-gray-mid">الحالة</th>
                <th className="text-center p-3 font-medium text-gray-mid">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-card-hover transition-colors">
                  <td className="p-3">
                    <div className="w-10 h-10 rounded bg-card overflow-hidden">
                      {product.images?.[0] && (
                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    <p className="font-medium">{product.name_ar}</p>
                    {product.name_fr && <p className="text-xs text-gray-mid">{product.name_fr}</p>}
                  </td>
                  <td className="p-3 text-gold font-bold">{formatPrice(product.price)}</td>
                  <td className="p-3">
                    <span className={product.stock < 5 ? "text-red-500" : "text-gray-mid"}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                      product.is_active
                        ? "bg-green-500/10 text-green-500"
                        : "bg-gray-500/10 text-gray-500"
                    }`}>
                      {product.is_active ? "نشط" : "غير نشط"}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-gold hover:text-gold-light transition-colors text-xs"
                    >
                      تعديل
                    </Link>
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
