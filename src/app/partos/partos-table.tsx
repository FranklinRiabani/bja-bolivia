'use client'

import type { ColumnDef } from '@tanstack/react-table'
import type { Parto } from '@/types/database'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/data-table/data-table'

const columns: ColumnDef<Parto>[] = [
  { accessorKey: 'parto_id', header: 'ID', size: 70 },
  { accessorKey: 'ci_madre', header: 'CI Madre' },
  { accessorKey: 'ci_recien_nacido', header: 'CI R.N.' },
  { accessorKey: 'fecha_parto', header: 'Fecha Parto' },
  {
    accessorKey: 'tipo_parto',
    header: 'Tipo',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge className={v === 'Natural' ? 'bg-[#0F6E56]' : 'bg-[#27AE60]'}>
          {v}
        </Badge>
      )
    },
  },
  { accessorKey: 'peso_nacimiento_kg', header: 'Peso (kg)' },
  { accessorKey: 'talla_nacimiento_cm', header: 'Talla (cm)' },
]

interface Props {
  data: Parto[]
  total: number
  page: number
}

export function PartosTable({ data, total, page }: Props) {
  return (
    <DataTable
      data={data as unknown as Record<string, unknown>[]}
      columns={columns as ColumnDef<Record<string, unknown>>[]}
      total={total}
      page={page}
      limit={20}
      downloadHref="/api/partos/download"
      tableLabel="Detalle Parto"
    />
  )
}
