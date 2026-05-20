'use client'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface MonthlyData {
  mes: string
  prenatales: number
  pediatricos: number
}

interface PagoEstado {
  estado: string
  cantidad: number
}

interface TipoParto {
  tipo: string
  cantidad: number
}

const PARTO_COLORS: Record<string, string> = {
  Natural: '#0F6E56',
  Cesárea: '#27AE60',
  Cesarea: '#27AE60',
}

const PAGO_COLORS: Record<string, string> = {
  Pagado: '#0F6E56',
  Pendiente: '#27AE60',
  Rechazado: '#e74c3c',
  Anulado: '#95a5a6',
}

export function LineChartCard({ data }: { data: MonthlyData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Controles por Mes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line
              type="monotone"
              dataKey="prenatales"
              name="Prenatales"
              stroke="#0F6E56"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="pediatricos"
              name="Pediátricos"
              stroke="#27AE60"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function BarChartCard({ data }: { data: PagoEstado[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Pagos por Estado
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
            <XAxis dataKey="estado" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="cantidad" name="Pagos" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.estado} fill={PAGO_COLORS[entry.estado] ?? '#0F6E56'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function PieChartCard({ data }: { data: TipoParto[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Tipos de Parto
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="cantidad"
              nameKey="tipo"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={({ name, percent }) =>
                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
              }
              labelLine={false}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.tipo}
                  fill={PARTO_COLORS[entry.tipo] ?? '#0F6E56'}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
