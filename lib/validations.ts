import { z } from "zod"

export const phoneSchema = z.string().regex(
  /^(05|06|07)\d{8}$/,
  "رقم الهاتف غير صحيح (يجب أن يبدأ بـ 05 أو 06 أو 07)"
)

export const checkoutSchema = z.object({
  customer_name: z.string().min(2, "الاسم مطلوب"),
  customer_phone: phoneSchema,
  customer_phone2: z.string().regex(/^(05|06|07)\d{8}$/, "رقم الهاتف غير صحيح").optional().or(z.literal("")),
  wilaya_id: z.number(),
  commune: z.string().min(2, "البلدية مطلوبة"),
  address_details: z.string().min(5, "تفاصيل العنوان مطلوبة"),
  notes: z.string().optional(),
})

export type CheckoutFormData = z.infer<typeof checkoutSchema>

export const productSchema = z.object({
  name_ar: z.string().min(1, "اسم المنتج بالعربية مطلوب"),
  name_fr: z.string().optional().or(z.literal("")),
  slug: z.string().min(1, "Slug مطلوب"),
  description_ar: z.string().optional().or(z.literal("")),
  description_fr: z.string().optional().or(z.literal("")),
  price: z.number().positive("السعر يجب أن يكون أكبر من 0"),
  old_price: z.number().positive().optional().or(z.literal("")),
  category_id: z.string().optional().or(z.literal("")),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.object({ name: z.string(), hex: z.string() })).optional(),
  stock: z.number().int().min(0, "المخزون لا يمكن أن يكون سالباً"),
  is_active: z.boolean().optional(),
  is_featured: z.boolean().optional(),
  is_new: z.boolean().optional(),
  is_sale: z.boolean().optional(),
})

export type ProductFormData = z.infer<typeof productSchema>

export const categorySchema = z.object({
  name_ar: z.string().min(1, "اسم الفئة بالعربية مطلوب"),
  name_fr: z.string().optional().or(z.literal("")),
  slug: z.string().min(1, "Slug مطلوب"),
  sort_order: z.number().int().optional(),
  is_active: z.boolean().optional(),
})

export const storeSettingsSchema = z.object({
  store_name_ar: z.string().min(1, "اسم المتجر مطلوب"),
  store_name_en: z.string().min(1, "Store name is required"),
  store_phone: z.string().optional().or(z.literal("")),
  store_email: z.string().email("البريد الإلكتروني غير صحيح").optional().or(z.literal("")),
  store_instagram: z.string().optional().or(z.literal("")),
  store_facebook: z.string().optional().or(z.literal("")),
  store_address: z.string().optional().or(z.literal("")),
  announcement_text: z.string().optional().or(z.literal("")),
  announcement_active: z.boolean().optional(),
  free_shipping_threshold: z.number().positive().optional().or(z.literal("")),
  meta_title: z.string().optional().or(z.literal("")),
  meta_description: z.string().optional().or(z.literal("")),
})
