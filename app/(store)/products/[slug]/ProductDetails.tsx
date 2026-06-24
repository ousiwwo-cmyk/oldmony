"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Plus, Minus, ShoppingBag, Zap } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { formatPrice } from "@/lib/utils"
import { trackViewContent, trackAddToCart } from "@/lib/pixel/browserPixel"
import { sendCAPIEvent } from "@/lib/pixel/capiEvents"
import { generateEventId, getFacebookCookies } from "@/lib/pixel/eventHelpers"
import ProductGrid from "@/components/store/ProductGrid"
import type { Product } from "@/types"

interface Props {
  product: Product
  relatedProducts: Product[]
}

export default function ProductDetails({ product, relatedProducts }: Props) {
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] ?? { name: "", hex: "" })
  const [quantity, setQuantity] = useState(1)

  const images = product.images?.length ? product.images : ["/placeholder.svg"]

  useEffect(() => {
    const eventId = generateEventId()
    const { fbp, fbc } = getFacebookCookies()

    trackViewContent({
      id: product.id,
      name: product.name_ar,
      price: Number(product.price),
    }, eventId)

    sendCAPIEvent({
      eventName: "ViewContent",
      eventId,
      customData: {
        content_ids: [product.id],
        content_name: product.name_ar,
        currency: "DZD",
        value: Number(product.price),
      },
      sourceUrl: window.location.href,
      fbp,
      fbc,
      userAgent: navigator.userAgent,
    })
  }, [product.id, product.name_ar, product.price])

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length) {
      toast.error("الرجاء اختيار المقاس")
      return
    }

    addItem({
      product_id: product.id,
      name_ar: product.name_ar,
      image: images[0],
      price: Number(product.price),
      size: selectedSize,
      color: selectedColor,
      quantity,
    })

    const eventId = generateEventId()
    const { fbp, fbc } = getFacebookCookies()

    trackAddToCart({
      id: product.id,
      name: product.name_ar,
      price: Number(product.price),
      quantity,
    }, eventId)

    sendCAPIEvent({
      eventName: "AddToCart",
      eventId,
      customData: {
        content_ids: [product.id],
        currency: "DZD",
        value: Number(product.price) * quantity,
        num_items: quantity,
      },
      sourceUrl: window.location.href,
      fbp,
      fbc,
      userAgent: navigator.userAgent,
    })

    toast.success("تمت الإضافة إلى السلة")
  }

  const handleBuyNow = () => {
    handleAddToCart()
    router.push("/checkout")
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-lg overflow-hidden bg-card border border-border">
            <img
              src={images[selectedImage]}
              alt={product.name_ar}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === selectedImage ? "border-gold" : "border-border"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-serif">{product.name_ar}</h1>
            {product.name_fr && (
              <p className="text-sm text-gray-mid mt-1">{product.name_fr}</p>
            )}
          </div>

          <div className="flex items-center gap-3">
            {product.old_price ? (
              <>
                <span className="text-2xl font-bold text-gold">{formatPrice(product.price)}</span>
                <span className="text-lg text-gray-mid line-through">{formatPrice(product.old_price)}</span>
              </>
            ) : (
              <span className="text-2xl font-bold text-gold">{formatPrice(product.price)}</span>
            )}
          </div>

          {product.colors?.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-2">اللون: <span className="text-gold">{selectedColor.name}</span></h3>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor.hex === c.hex ? "border-gold scale-110" : "border-border"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {product.sizes?.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-2">المقاس</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-sm border rounded-lg transition-all ${
                      selectedSize === s
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-border hover:border-gold"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-medium mb-2">الكمية</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 border border-border rounded-lg hover:border-gold transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-lg font-bold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 border border-border rounded-lg hover:border-gold transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-3">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 w-full bg-gold text-background py-3 rounded-lg font-bold hover:bg-gold-light transition-colors text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              أضف للسلة
            </button>

            <button
              onClick={handleBuyNow}
              className="flex items-center justify-center gap-2 w-full border border-gold text-gold py-3 rounded-lg font-bold hover:bg-gold/10 transition-colors text-sm"
            >
              <Zap className="w-4 h-4" />
              اشتري الآن
            </button>
          </div>

          <div className="bg-card rounded-lg border border-border p-4 text-sm space-y-1">
            <p>🚚 التوصيل متاح لجميع ولايات الجزائر</p>
            <p>💵 الدفع عند الاستلام</p>
            <p>🔄 الإرجاع خلال 7 أيام</p>
          </div>

          {(product.description_ar || product.description_fr) && (
            <div>
              <h3 className="font-bold mb-2">الوصف</h3>
              <p className="text-sm text-gray-mid leading-relaxed">
                {product.description_ar || product.description_fr}
              </p>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <ProductGrid products={relatedProducts} title="منتجات مشابهة" />
      )}
    </div>
  )
}
