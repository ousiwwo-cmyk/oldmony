import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import ProductForm from "@/components/admin/ProductForm"
import type { Category } from "@/types"

async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
    return (data as Category[]) ?? []
  } catch {
    return []
  }
}

export default async function NewProductPage() {
  const categories = await getCategories()

  return (
    <div>
      <AdminHeader title="إضافة منتج جديد" />
      <ProductForm categories={categories} />
    </div>
  )
}
