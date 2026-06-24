export interface Product {
  id: string
  name_ar: string
  name_fr: string | null
  slug: string
  description_ar: string | null
  description_fr: string | null
  price: number
  old_price: number | null
  images: string[]
  category_id: string | null
  sizes: string[]
  colors: { name: string; hex: string }[]
  stock: number
  is_featured: boolean
  is_active: boolean
  is_new: boolean
  is_sale: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name_ar: string
  name_fr: string | null
  slug: string
  image: string | null
  sort_order: number
  is_active: boolean
  created_at: string
}

export interface Wilaya {
  id: number
  code: number
  name_ar: string
  name_fr: string
  shipping_price: number
  is_active: boolean
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_phone2: string | null
  wilaya_id: number | null
  wilaya_name: string | null
  commune: string
  address_details: string
  items: OrderItem[]
  subtotal: number
  shipping_price: number
  total: number
  status: OrderStatus
  notes: string | null
  admin_notes: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  product_id: string
  name: string
  size: string
  color: string
  quantity: number
  price: number
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned'

export interface StoreSettings {
  id: number
  store_name_ar: string
  store_name_en: string
  store_phone: string | null
  store_email: string | null
  store_instagram: string | null
  store_facebook: string | null
  store_address: string | null
  announcement_text: string | null
  announcement_active: boolean
  free_shipping_threshold: number | null
  fb_pixel_id: string | null
  fb_access_token: string | null
  fb_test_event_code: string | null
  fb_pixel_active: boolean
  meta_title: string | null
  meta_description: string | null
  updated_at: string
}

export interface CartItem {
  product_id: string
  name_ar: string
  image: string
  price: number
  size: string
  color: { name: string; hex: string }
  quantity: number
}
