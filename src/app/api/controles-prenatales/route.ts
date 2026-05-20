import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['control_prenatal_id', 'ci_beneficiaria', 'fecha_control', 'nro_control', 'resultado']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'control_prenatal_id')
    const search = sp.get('search') ?? ''
    const ci = sp.get('ci') ?? ''
    const nro_control = sp.get('nro_control') ?? ''
    const resultado = sp.get('resultado') ?? ''

    let query = supabase.from('bja_controles_prenatales').select('*', { count: 'exact' })

    if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
    if (ci) query = query.ilike('ci_beneficiaria', `%${ci}%`)
    if (nro_control) query = query.eq('nro_control', parseInt(nro_control))
    if (resultado) query = query.ilike('resultado', `%${resultado}%`)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'bja_controles_prenatales')
  } catch {
    return errorResponse('Internal server error')
  }
}
