'use client'

import type { ColumnDef } from '@tanstack/react-table'
import type { Pago } from '@/types/database'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/data-table/data-table'

const ESTADO_COLORS: Record<string, string> = {
  Pagado: 'bg-[#0F6E56]',
  Pendiente: 'bg-[#27AE60]',
  Rechazado: 'bg-red-500',
  Anulado: 'bg-gray-400',
}

const columns: ColumnDef<Pago>[] = [
  { accessorKey: 'pago_id', header: 'ID', size: 70 },
  { accessorKey: 'ci_beneficiaria', header: 'CI Beneficiaria' },
  { accessorKey: 'concepto_pago', header: 'Concepto' },
  {
    accessorKey: 'monto_bs',
    header: 'Monto Bs',
    cell: ({ getValue }) => `Bs ${Number(getValue<number>()).toFixed(2)}`,
  },
  { accessorKey: 'fecha_pago', header: 'Fecha Pago' },
  {
    accessorKey: 'estado_pago',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return <Badge className={ESTADO_COLORS[v] ?? 'bg-gray-400'}>{v}</Badge>
    },
  },
  { accessorKey: 'canal_pago', header: 'Canal' },
]

interface Props {
  data: Pago[]
  total: number
  page: number
}

export function PagosTable({ data, total, page }: Props) {
  return (
    <DataTable
      data={data as unknown as Record<string, unknown>[]}
      columns={columns as ColumnDef<Record<string, unknown>>[]}
      total={total}
      page={page}
      limit={20}
      downloadHref="/api/pagos/download"
      tableLabel="Detalle Pago"
    />
  )
}
