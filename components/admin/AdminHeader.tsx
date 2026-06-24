"use client"

interface Props {
  title: string
  subtitle?: string
}

export default function AdminHeader({ title, subtitle }: Props) {
  const today = new Date().toLocaleDateString("ar-DZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold font-serif">{title}</h1>
        {subtitle && <p className="text-sm text-gray-mid">{subtitle}</p>}
      </div>
      <p className="text-sm text-gray-mid">{today}</p>
    </div>
  )
}
