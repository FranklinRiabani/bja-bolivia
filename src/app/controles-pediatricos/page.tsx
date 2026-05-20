import { supabase } from '@/lib/supabase'
import { DataTable } from '@/components/data-table/data-table'
import type { ColumnDef } from '@tanstack/react-table'
import type { ControlPediatrico } from '@/types/database'
import { TableSearchForm } from '@/components/data-table/table-search-form'

const columns: ColumnDef<ControlPediatrico>[] = [
  { accessorKey: 'control_pediatrico_id', header: 'ID', size: 70 },
  { accessorKey: 'ci_nino', header: 'CI Niño' },
  { accessorKey: 'ci_madre', header: 'CI Madre' },
  { accessorKey: 'nro_control', header: '# Control', size: 90 },
  { accessorKey: 'fecha_control', header: 'Fecha Control' },
  { accessorKey: 'peso_nino_kg', header: 'Peso (kg)' },
  { accessorKey: 'talla_nino_cm', header: 'Talla (cm)' },
  { accessorKey: 'vacuna_aplicada', header: 'Vacuna' },
  { accessorKey: 'resultado', header: 'Resultado' },
]

export default async function ControlesPediatricosPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; vacuna?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const vacuna = sp.vacuna ?? ''

  let query = supabase.from('bja_controles_pediatricos').select('*', { count: 'exact' })

  if (search) query = query.ilike('ci_nino', `%${search}%`)
  if (vacuna) query = query.ilike('vacuna_aplicada', `%${vacuna}%`)

  const { data, count } = await query
    .order('control_pediatrico_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Controles Pediátricos</h1>
        <p className="text-muted-foreground text-sm mt-1">bja_controles_pediatricos</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por CI Niño...', type: 'text' },
          { name: 'vacuna', placeholder: 'Vacuna aplicada...', type: 'text' },
        ]}
      />

      <DataTable
        data={(data ?? []) as unknown as Record<string, unknown>[]}
        columns={columns as ColumnDef<Record<string, unknown>>[]}
        total={count ?? 0}
        page={page}
        limit={limit}
        downloadHref="/api/controles-pediatricos/download"
        tableLabel="Detalle Control Pediátrico"
      />
    </div>
  )
}
