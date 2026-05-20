import { NextResponse } from 'next/server'

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function apiResponse<T>(
  data: T[],
  pagination: { page: number; limit: number; total: number },
  table: string,
) {
  return NextResponse.json(
    {
      data,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total: pagination.total,
        total_pages: Math.ceil(pagination.total / pagination.limit),
      },
      system: 'BJA',
      table,
    },
    { headers: corsHeaders },
  )
}

export function errorResponse(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status, headers: corsHeaders })
}

export function arrayToCSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return ''
  const headers = Object.keys(data[0])
  const rows = data.map((row) =>
    headers
      .map((h) => {
        const val = row[h]
        if (val === null || val === undefined) return ''
        const str = String(val)
        return str.includes(',') || str.includes('"') || str.includes('\n')
          ? `"${str.replace(/"/g, '""')}"`
          : str
      })
      .join(','),
  )
  return [headers.join(','), ...rows].join('\n')
}

export function parsePagination(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '20')))
  const offset = (page - 1) * limit
  return { page, limit, offset }
}

export function parseSorting(searchParams: URLSearchParams, validColumns: string[], defaultCol: string) {
  const raw = searchParams.get('sort_by') ?? defaultCol
  const sort_by = validColumns.includes(raw) ? raw : defaultCol
  const sort_order = searchParams.get('sort_order') === 'desc' ? false : true
  return { sort_by, ascending: sort_order }
}
