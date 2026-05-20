import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, errorResponse, arrayToCSV } from '@/lib/api'

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('bja_controles_prenatales')
      .select('*')
      .order('control_prenatal_id', { ascending: true })

    if (error) return errorResponse(error.message)

    const csv = arrayToCSV(data as Record<string, unknown>[])
    return new NextResponse(csv, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="bja_controles_prenatales.csv"',
      },
    })
  } catch {
    return errorResponse('Internal server error')
  }
}
