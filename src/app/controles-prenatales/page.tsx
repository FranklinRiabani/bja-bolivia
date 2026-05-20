import { supabase } from '@/lib/supabase'
import { DataTable } from '@/components/data-table/data-table'
import type { ColumnDef } from '@tanstack/react-table'
import type { ControlPrenatal } from '@/types/database'
import { TableSearchForm } from '@/components/data-table/table-search-form'

const columns: ColumnDef<ControlPrenatal>[] = [
  { accessorKey: 'control_prenatal_id', header: 'ID', size: 70 },
  { accessorKey: 'ci_beneficiaria', header: 'CI Beneficiaria' },
  { accessorKey: 'nro_control', header: '# Control', size: 90 },
  { accessorKey: 'fecha_control', header: 'Fecha Control' },
  { accessorKey: 'semana_gestacion', header: 'Sem. Gest.' },
  { accessorKey: 'peso_madre_kg', header: 'Peso (kg)' },
  { accessorKey: 'presion_arterial', header: 'Presión' },
  { accessorKey: 'resultado', header: 'Resultado' },
]

export default async function ControlesPrenatalesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; resultado?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const resultado = sp.resultado ?? ''

  let query = supabase.from('bja_controles_prenatales').select('*', { count: 'exact' })

  if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
  if (resultado) query = query.ilike('resultado', `%${resultado}%`)

  const { data, count } = await query
    .order('control_prenatal_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Controles Prenatales</h1>
        <p className="text-muted-foreground text-sm mt-1">bja_controles_prenatales</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por CI...', type: 'text' },
          { name: 'resultado', placeholder: 'Resultado...', type: 'text' },
        ]}
      />

      <DataTable
        data={(data ?? []) as unknown as Record<string, unknown>[]}
        columns={columns as ColumnDef<Record<string, unknown>>[]}
        total={count ?? 0}
        page={page}
        limit={limit}
        downloadHref="/api/controles-prenatales/download"
        tableLabel="Detalle Control Prenatal"
      />
    </div>
  )
}
