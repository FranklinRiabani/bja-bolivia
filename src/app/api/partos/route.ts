import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['parto_id', 'ci_madre', 'fecha_parto', 'tipo_parto', 'establecimiento_id']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'parto_id')
    const search = sp.get('search') ?? ''
    const ci = sp.get('ci') ?? ''
    const tipo_parto = sp.get('tipo_parto') ?? ''

    let query = supabase.from('bja_partos').select('*', { count: 'exact' })

    if (search) query = query.ilike('ci_madre', `%${search}%`)
    if (ci) query = query.ilike('ci_madre', `%${ci}%`)
    if (tipo_parto) query = query.eq('tipo_parto', tipo_parto)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'bja_partos')
  } catch {
    return errorResponse('Internal server error')
  }
}
