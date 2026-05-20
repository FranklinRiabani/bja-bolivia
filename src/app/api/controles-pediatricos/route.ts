import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['control_pediatrico_id', 'ci_nino', 'ci_madre', 'fecha_control', 'nro_control', 'resultado']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'control_pediatrico_id')
    const search = sp.get('search') ?? ''
    const ci = sp.get('ci') ?? ''
    const vacuna = sp.get('vacuna') ?? ''
    const resultado = sp.get('resultado') ?? ''

    let query = supabase.from('bja_controles_pediatricos').select('*', { count: 'exact' })

    if (search) query = query.ilike('ci_nino', `%${search}%`)
    if (ci) query = query.ilike('ci_nino', `%${ci}%`)
    if (vacuna) query = query.ilike('vacuna_aplicada', `%${vacuna}%`)
    if (resultado) query = query.ilike('resultado', `%${resultado}%`)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'bja_controles_pediatricos')
  } catch {
    return errorResponse('Internal server error')
  }
}
