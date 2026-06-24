import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import SettingsForm from "./SettingsForm"
import type { StoreSettings } from "@/types"

async function getSettings(): Promise<StoreSettings | null> {
  const supabase = await createClient()
  const { data } = await supabase.from("store_settings").select("*").eq("id", 1).single()
  return data as StoreSettings | null
}

export default async function AdminSettingsPage() {
  const settings = await getSettings()

  return (
    <div>
      <AdminHeader title="إعدادات المتجر" />
      <SettingsForm settings={settings} />
    </div>
  )
}
