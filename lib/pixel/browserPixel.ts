import { generateEventId } from "./eventHelpers"

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void
    _fbq: unknown
  }
}

export function trackPixelEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
): string {
  const id = eventId || generateEventId()

  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName, params || {}, { eventID: id })
  }

  return id
}

export function trackViewContent(
  product: { id: string; name: string; price: number; category?: string },
  eventId?: string
): string {
  return trackPixelEvent(
    "ViewContent",
    {
      content_ids: [product.id],
      content_name: product.name,
      content_category: product.category,
      content_type: "product",
      currency: "DZD",
      value: product.price,
    },
    eventId
  )
}

export function trackAddToCart(
  item: { id: string; name: string; price: number; quantity: number },
  eventId?: string
): string {
  return trackPixelEvent(
    "AddToCart",
    {
      content_ids: [item.id],
      content_name: item.name,
      content_type: "product",
      currency: "DZD",
      value: item.price * item.quantity,
      num_items: item.quantity,
    },
    eventId
  )
}

export function trackInitiateCheckout(
  cart: {
    items: Array<{ id: string; quantity: number; price: number }>
    total: number
  },
  eventId?: string
): string {
  return trackPixelEvent(
    "InitiateCheckout",
    {
      content_ids: cart.items.map((i) => i.id),
      contents: cart.items.map((i) => ({
        id: i.id,
        quantity: i.quantity,
        item_price: i.price,
      })),
      num_items: cart.items.reduce((sum, i) => sum + i.quantity, 0),
      currency: "DZD",
      value: cart.total,
    },
    eventId
  )
}

export function trackPurchase(
  order: {
    orderId: string
    items: Array<{ id: string; quantity: number; price: number }>
    total: number
  },
  eventId?: string
): string {
  return trackPixelEvent(
    "Purchase",
    {
      content_ids: order.items.map((i) => i.id),
      contents: order.items.map((i) => ({
        id: i.id,
        quantity: i.quantity,
        item_price: i.price,
      })),
      num_items: order.items.reduce((sum, i) => sum + i.quantity, 0),
      currency: "DZD",
      value: order.total,
      order_id: order.orderId,
    },
    eventId
  )
}

export function trackSearch(searchTerm: string, eventId?: string): string {
  return trackPixelEvent("Search", { search_string: searchTerm }, eventId)
}

export function trackPageView(eventId?: string): string {
  return trackPixelEvent("PageView", undefined, eventId)
}
