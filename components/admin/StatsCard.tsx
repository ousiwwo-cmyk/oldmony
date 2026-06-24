interface Props {
  title: string
  value: string | number
  icon: string
  color?: string
}

export default function StatsCard({ title, value, icon, color = "text-gold" }: Props) {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-sm text-gray-mid">{title}</p>
    </div>
  )
}
