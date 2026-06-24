export interface PixelUserData {
  em?: string
  ph?: string
  fn?: string
  ln?: string
  ct?: string
  st?: string
  country?: string
  client_ip_address?: string
  client_user_agent?: string
  fbc?: string
  fbp?: string
}

export interface PixelCustomData {
  currency?: string
  value?: number
  content_name?: string
  content_category?: string
  content_ids?: string[]
  contents?: Array<{
    id: string
    quantity: number
    item_price?: number
  }>
  num_items?: number
  order_id?: string
  search_string?: string
}

export interface CAPIEventPayload {
  event_name: string
  event_time: number
  event_id: string
  event_source_url: string
  action_source: "website"
  user_data: PixelUserData
  custom_data?: PixelCustomData
}
