"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import type { Product } from "@/types"
import { formatPrice } from "@/lib/utils"

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const image = product.images?.[0] || "/placeholder.svg"

  return (
    <div className="group relative bg-card rounded-lg overflow-hidden border border-border transition-all duration-300 hover:border-gold/30 hover:-translate-y-1">
      <Link href={`/products/${product.slug}`} className="block aspect-[3/4] overflow-hidden bg-card">
        <img
          src={image}
          alt={product.name_ar}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {(product.is_new || product.is_sale) && (
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {product.is_new && (
              <span className="bg-gold text-background text-[10px] font-bold px-2 py-1 rounded">
                جديد
              </span>
            )}
            {product.is_sale && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                تخفيض
              </span>
            )}
          </div>
        )}
      </Link>

      <div className="p-3">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium text-sm truncate hover:text-gold transition-colors">
            {product.name_ar}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-1">
          {product.old_price ? (
            <>
              <span className="text-gold font-bold text-sm">{formatPrice(product.price)}</span>
              <span className="text-gray-mid text-xs line-through">{formatPrice(product.old_price)}</span>
            </>
          ) : (
            <span className="text-gold font-bold text-sm">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </div>
  )
}
