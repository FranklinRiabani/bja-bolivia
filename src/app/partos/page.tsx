import { supabase } from '@/lib/supabase'
import { TableSearchForm } from '@/components/data-table/table-search-form'
import { PartosTable } from './partos-table'
import type { Parto } from '@/types/database'

export default async function PartosPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; tipo_parto?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const tipo_parto = sp.tipo_parto ?? ''

  let query = supabase.from('bja_partos').select('*', { count: 'exact' })

  if (search) query = query.ilike('ci_madre', `%${search}%`)
  if (tipo_parto) query = query.eq('tipo_parto', tipo_parto)

  const { data, count } = await query
    .order('parto_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Partos</h1>
        <p className="text-muted-foreground text-sm mt-1">bja_partos</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por CI Madre...', type: 'text' },
          { name: 'tipo_parto', placeholder: 'Tipo (Natural / Cesárea)', type: 'text' },
        ]}
      />

      <PartosTable
        data={(data ?? []) as Parto[]}
        total={count ?? 0}
        page={page}
      />
    </div>
  )
}
