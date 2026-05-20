import { supabase } from '@/lib/supabase'
import { TableSearchForm } from '@/components/data-table/table-search-form'
import { InscripcionesTable } from './inscripciones-table'
import type { Inscripcion } from '@/types/database'

export default async function InscripcionesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; estado?: string }>
}) {
  const sp = await searchParams
  const page = Math.max(1, parseInt(sp.page ?? '1'))
  const limit = 20
  const offset = (page - 1) * limit
  const search = sp.search ?? ''
  const estado = sp.estado ?? ''

  let query = supabase
    .from('bja_inscripciones')
    .select('*', { count: 'exact' })

  if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
  if (estado) query = query.eq('estado', estado)

  const { data, count } = await query
    .order('inscripcion_id', { ascending: true })
    .range(offset, offset + limit - 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">Inscripciones</h1>
        <p className="text-muted-foreground text-sm mt-1">bja_inscripciones</p>
      </div>

      <TableSearchForm
        fields={[
          { name: 'search', placeholder: 'Buscar por CI...', type: 'text' },
          { name: 'estado', placeholder: 'Estado (Activa / Baja)', type: 'text' },
        ]}
      />

      <InscripcionesTable
        data={(data ?? []) as Inscripcion[]}
        total={count ?? 0}
        page={page}
      />
    </div>
  )
}
