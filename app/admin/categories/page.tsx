import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import type { Category } from "@/types"
import CategoryManager from "./CategoryManager"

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

export default async function AdminCategoriesPage() {
  const categories = await getCategories()

  return (
    <div>
      <AdminHeader title="الفئات" subtitle={`${categories.length} فئة`} />
      <CategoryManager initialCategories={categories} />
    </div>
  )
}
