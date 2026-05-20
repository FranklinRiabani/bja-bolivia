import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { corsHeaders, errorResponse, arrayToCSV } from '@/lib/api'

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('establecimientos_salud')
      .select('*')
      .order('establecimiento_id', { ascending: true })

    if (error) return errorResponse(error.message)

    const csv = arrayToCSV(data as Record<string, unknown>[])
    return new NextResponse(csv, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="establecimientos_salud.csv"',
      },
    })
  } catch {
    return errorResponse('Internal server error')
  }
}
