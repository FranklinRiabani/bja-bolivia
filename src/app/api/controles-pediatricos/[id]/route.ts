import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, errorResponse } from '@/lib/api'

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const numId = parseInt(id)
    if (isNaN(numId)) return errorResponse('ID inválido', 400)

    const { data, error } = await supabase
      .from('bja_controles_pediatricos')
      .select('*')
      .eq('control_pediatrico_id', numId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return errorResponse('Registro no encontrado', 404)
      return errorResponse(error.message)
    }
    return NextResponse.json({ data, system: 'BJA', table: 'bja_controles_pediatricos' }, { headers: corsHeaders })
  } catch {
    return errorResponse('Internal server error')
  }
}
