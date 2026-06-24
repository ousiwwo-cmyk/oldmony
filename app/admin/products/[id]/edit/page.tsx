import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import ProductForm from "@/components/admin/ProductForm"
import type { Product, Category } from "@/types"

async function getProduct(id: string): Promise<Product | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase.from("products").select("*").eq("id", id).single()
    return data as Product | null
  } catch {
    return null
  }
}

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

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [product, categories] = await Promise.all([getProduct(id), getCategories()])

  if (!product) notFound()

  return (
    <div>
      <AdminHeader title={`تعديل: ${product.name_ar}`} />
      <ProductForm product={product} categories={categories} />
    </div>
  )
}
