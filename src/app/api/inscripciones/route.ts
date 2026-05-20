import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['inscripcion_id', 'ci_beneficiaria', 'fecha_inscripcion', 'estado', 'establecimiento_id']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'inscripcion_id')
    const search = sp.get('search') ?? ''
    const estado = sp.get('estado') ?? ''
    const ci = sp.get('ci') ?? ''

    let query = supabase.from('bja_inscripciones').select('*', { count: 'exact' })

    if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
    if (ci) query = query.ilike('ci_beneficiaria', `%${ci}%`)
    if (estado) query = query.eq('estado', estado)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'bja_inscripciones')
  } catch {
    return errorResponse('Internal server error')
  }
}
