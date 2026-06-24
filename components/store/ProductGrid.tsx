import type { Product } from "@/types"
import ProductCard from "./ProductCard"

interface Props {
  products: Product[]
  title?: string
  link?: string
}

export default function ProductGrid({ products, title, link }: Props) {
  return (
    <section className="py-12">
      {title && (
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold font-serif">{title}</h2>
          {link && (
            <a href={link} className="text-sm text-gold hover:text-gold-light transition-colors">
              عرض الكل ←
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
