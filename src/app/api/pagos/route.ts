import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['pago_id', 'ci_beneficiaria', 'fecha_pago', 'estado_pago', 'monto_bs', 'concepto_pago']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'pago_id')
    const search = sp.get('search') ?? ''
    const ci = sp.get('ci') ?? ''
    const estado_pago = sp.get('estado_pago') ?? ''
    const concepto_pago = sp.get('concepto_pago') ?? ''

    let query = supabase.from('bja_pagos').select('*', { count: 'exact' })

    if (search) query = query.ilike('ci_beneficiaria', `%${search}%`)
    if (ci) query = query.ilike('ci_beneficiaria', `%${ci}%`)
    if (estado_pago) query = query.eq('estado_pago', estado_pago)
    if (concepto_pago) query = query.ilike('concepto_pago', `%${concepto_pago}%`)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'bja_pagos')
  } catch {
    return errorResponse('Internal server error')
  }
}
