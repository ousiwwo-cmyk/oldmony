import { createClient } from "@/lib/supabase/server"
import AdminHeader from "@/components/admin/AdminHeader"
import type { Wilaya } from "@/types"
import WilayaManager from "./WilayaManager"

async function getWilayat(): Promise<Wilaya[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase.from("wilayat").select("*").order("code", { ascending: true })
    return (data as Wilaya[]) ?? []
  } catch {
    return []
  }
}

export default async function AdminWilayatPage() {
  const wilayat = await getWilayat()

  return (
    <div>
      <AdminHeader title="الولايات والتوصيل" subtitle="إدارة أسعار التوصيل لجميع ولايات الجزائر" />

      {wilayat.length > 0 ? (
        <WilayaManager initialWilayat={wilayat} />
      ) : (
        <div className="bg-card rounded-lg border border-border p-6">
          <WilayaManager initialWilayat={wilayat} />
        </div>
      )}
    </div>
  )
}
