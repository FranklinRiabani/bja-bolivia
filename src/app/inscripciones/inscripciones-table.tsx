'use client'

import type { ColumnDef } from '@tanstack/react-table'
import type { Inscripcion } from '@/types/database'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/data-table/data-table'

const columns: ColumnDef<Inscripcion>[] = [
  { accessorKey: 'inscripcion_id', header: 'ID', size: 70 },
  { accessorKey: 'ci_beneficiaria', header: 'CI Beneficiaria' },
  { accessorKey: 'establecimiento_id', header: 'Estab. ID', size: 90 },
  { accessorKey: 'fecha_inscripcion', header: 'Fecha Inscripción' },
  { accessorKey: 'semana_gestacion', header: 'Sem. Gest.' },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge
          variant={v === 'Activa' ? 'default' : 'secondary'}
          className={v === 'Activa' ? 'bg-[#0F6E56]' : ''}
        >
          {v}
        </Badge>
      )
    },
  },
]

interface Props {
  data: Inscripcion[]
  total: number
  page: number
}

export function InscripcionesTable({ data, total, page }: Props) {
  return (
    <DataTable
      data={data as unknown as Record<string, unknown>[]}
      columns={columns as ColumnDef<Record<string, unknown>>[]}
      total={total}
      page={page}
      limit={20}
      downloadHref="/api/inscripciones/download"
      tableLabel="Detalle Inscripción"
    />
  )
}
