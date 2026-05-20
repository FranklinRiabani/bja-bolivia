import { supabase } from '@/lib/supabase'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { LineChartCard, BarChartCard, PieChartCard } from '@/components/dashboard/charts'

async function getDashboardData() {
  const [insc, cpre, parto, cped, pagos, monto] = await Promise.all([
    supabase.from('bja_inscripciones').select('*', { count: 'exact', head: true }),
    supabase.from('bja_controles_prenatales').select('*', { count: 'exact', head: true }),
    supabase.from('bja_partos').select('*', { count: 'exact', head: true }),
    supabase.from('bja_controles_pediatricos').select('*', { count: 'exact', head: true }),
    supabase.from('bja_pagos').select('*', { count: 'exact', head: true }),
    supabase.from('bja_pagos').select('monto_bs').eq('estado_pago', 'Pagado'),
  ])

  const totalMonto = (monto.data ?? []).reduce((sum, r) => sum + Number(r.monto_bs), 0)

  const [cpreAll, cpedAll, pagosAll, partosAll] = await Promise.all([
    supabase.from('bja_controles_prenatales').select('fecha_control'),
    supabase.from('bja_controles_pediatricos').select('fecha_control'),
    supabase.from('bja_pagos').select('estado_pago'),
    supabase.from('bja_partos').select('tipo_parto'),
  ])

  const monthMap = new Map<string, { prenatales: number; pediatricos: number }>()

  for (const r of cpreAll.data ?? []) {
    const mes = r.fecha_control?.substring(0, 7) ?? 'N/A'
    const cur = monthMap.get(mes) ?? { prenatales: 0, pediatricos: 0 }
    monthMap.set(mes, { ...cur, prenatales: cur.prenatales + 1 })
  }
  for (const r of cpedAll.data ?? []) {
    const mes = r.fecha_control?.substring(0, 7) ?? 'N/A'
    const cur = monthMap.get(mes) ?? { prenatales: 0, pediatricos: 0 }
    monthMap.set(mes, { ...cur, pediatricos: cur.pediatricos + 1 })
  }

  const lineData = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([mes, v]) => ({ mes, ...v }))

  const estadoMap = new Map<string, number>()
  for (const r of pagosAll.data ?? []) {
    estadoMap.set(r.estado_pago, (estadoMap.get(r.estado_pago) ?? 0) + 1)
  }
  const barData = Array.from(estadoMap.entries()).map(([estado, cantidad]) => ({ estado, cantidad }))

  const tipoMap = new Map<string, number>()
  for (const r of partosAll.data ?? []) {
    tipoMap.set(r.tipo_parto, (tipoMap.get(r.tipo_parto) ?? 0) + 1)
  }
  const pieData = Array.from(tipoMap.entries()).map(([tipo, cantidad]) => ({ tipo, cantidad }))

  return {
    stats: [
      { label: 'Inscripciones', value: (insc.count ?? 0).toLocaleString(), icon: '📋' },
      { label: 'Controles Prenatales', value: (cpre.count ?? 0).toLocaleString(), icon: '🤰' },
      { label: 'Partos Registrados', value: (parto.count ?? 0).toLocaleString(), icon: '👶' },
      { label: 'Controles Pediátricos', value: (cped.count ?? 0).toLocaleString(), icon: '🩺' },
      { label: 'Pagos Realizados', value: (pagos.count ?? 0).toLocaleString(), icon: '💰' },
      {
        label: 'Monto Total Pagado',
        value: `Bs ${totalMonto.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        icon: '💵',
        description: 'Solo pagos en estado Pagado',
      },
    ],
    lineData,
    barData,
    pieData,
  }
}

export default async function DashboardPage() {
  const { stats, lineData, barData, pieData } = await getDashboardData()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Sistema Bono Juana Azurduy — Datos OLTP para Data Warehouse
        </p>
      </div>

      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <LineChartCard data={lineData} />
        </div>
        <PieChartCard data={pieData} />
      </div>

      <BarChartCard data={barData} />
    </div>
  )
}
