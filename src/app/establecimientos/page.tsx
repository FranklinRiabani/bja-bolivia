import { supabase } from '@/lib/supabase'
import { DataTable } from '@/components/data-table/data-table'
import type { ColumnDef } from '@tanstack/react-table'
import type { EstablecimientoSalud } from '@/types/database'
import { TableSearchForm } from '@/components/data-table/table-search-form'

const columns: ColumnDef<EstablecimientoSalud>[] = [
  { accessorKey: 'establecimiento_id', header: 'ID', size: 70 },
  { accessorKey: 'codigo_snis', header: 'SNIS' },
  { accessorKey: 'nombre', header: 'Nombre' },
  { accessorKey: 'tipo', header: 'Tipo' },
  { accessorKey: 'nivel_atencion', header: 'Nivel' },
  { accessorKey: 'municipio', header: 'Municipio' },
  { accessorKey: 'departamento', header: 'Departamento' },
  { accessorKey: 'red_salud', header: 'Red Salud' },
  { accessorKey: 'estado', header: 'Estado' },
]

export default async function EstablecimientosPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; departamento?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const departamento = sp.departamento ?? ''

  let query = supabase.from('establecimientos_salud').select('*', { count: 'exact' })

  if (search) query = query.ilike('nombre', `%${search}%`)
  if (departamento) query = query.eq('departamento', departamento)

  const { data, count } = await query
    .order('establecimiento_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Establecimientos de Salud</h1>
        <p className="text-muted-foreground text-sm mt-1">establecimientos_salud</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por nombre...', type: 'text' },
          { name: 'departamento', placeholder: 'Departamento...', type: 'text' },
        ]}
      />

      <DataTable
        data={(data ?? []) as unknown as Record<string, unknown>[]}
        columns={columns as ColumnDef<Record<string, unknown>>[]}
        total={count ?? 0}
        page={page}
        limit={limit}
        downloadHref="/api/establecimientos/download"
        tableLabel="Detalle Establecimiento"
      />
    </div>
  )
}
