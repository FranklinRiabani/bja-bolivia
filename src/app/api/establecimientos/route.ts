import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, apiResponse, errorResponse, parsePagination, parseSorting } from '@/lib/api'

const VALID_SORT = ['establecimiento_id', 'nombre', 'municipio', 'departamento', 'tipo', 'estado']

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(request: NextRequest) {
  try {
    const sp = new URL(request.url).searchParams
    const { page, limit, offset } = parsePagination(sp)
    const { sort_by, ascending } = parseSorting(sp, VALID_SORT, 'establecimiento_id')
    const search = sp.get('search') ?? ''
    const departamento = sp.get('departamento') ?? ''
    const tipo = sp.get('tipo') ?? ''

    let query = supabase.from('establecimientos_salud').select('*', { count: 'exact' })

    if (search) query = query.ilike('nombre', `%${search}%`)
    if (departamento) query = query.eq('departamento', departamento)
    if (tipo) query = query.eq('tipo', tipo)

    const { data, error, count } = await query
      .order(sort_by, { ascending })
      .range(offset, offset + limit - 1)

    if (error) return errorResponse(error.message)
    return apiResponse(data ?? [], { page, limit, total: count ?? 0 }, 'establecimientos_salud')
  } catch {
    return errorResponse('Internal server error')
  }
}
