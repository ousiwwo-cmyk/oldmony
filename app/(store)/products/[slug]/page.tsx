import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import ProductDetails from "./ProductDetails"
import type { Product } from "@/types"

async function getProduct(slug: string): Promise<Product | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single()

  return data as Product | null
}

async function getRelatedProducts(categoryId: string | null, currentId: string): Promise<Product[]> {
  if (!categoryId) return []
  const supabase = await createClient()
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .eq("category_id", categoryId)
    .neq("id", currentId)
    .limit(4)

  return (data as Product[]) ?? []
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) notFound()

  const related = await getRelatedProducts(product.category_id, product.id)

  return <ProductDetails product={product} relatedProducts={related} />
}
