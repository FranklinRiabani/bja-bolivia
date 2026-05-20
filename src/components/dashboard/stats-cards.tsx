import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Stat {
  label: string
  value: string
  icon: string
  description?: string
}

export function StatsCards({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {stats.map((s) => (
        <Card key={s.label} className="border-l-4 border-l-[#0F6E56]">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <span>{s.icon}</span>
              {s.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-2xl font-bold text-[#0F6E56]">{s.value}</p>
            {s.description && <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
