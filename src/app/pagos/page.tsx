import { supabase } from '@/lib/supabase'
import { TableSearchForm } from '@/components/data-table/table-search-form'
import { PagosTable } from './pagos-table'
import type { Pago } from '@/types/database'

export default async function PagosPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; estado_pago?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const estado_pago = sp.estado_pago ?? ''

  let query = supabase.from('bja_pagos').select('*', { count: 'exact' })

  if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
  if (estado_pago) query = query.eq('estado_pago', estado_pago)

  const { data, count } = await query
    .order('pago_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Pagos</h1>
        <p className="text-muted-foreground text-sm mt-1">bja_pagos</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por CI...', type: 'text' },
          { name: 'estado_pago', placeholder: 'Estado (Pagado / Pendiente / Rechazado / Anulado)', type: 'text' },
        ]}
      />

      <PagosTable
        data={(data ?? []) as Pago[]}
        total={count ?? 0}
        page={page}
      />
    </div>
  )
}
