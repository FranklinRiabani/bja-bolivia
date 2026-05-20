import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const BASE = 'https://bono-juana-azurduy.vercel.app'

const endpoints = [
  {
    table: 'Inscripciones',
    prefix: '/api/inscripciones',
    idField: 'inscripcion_id',
    filters: ['search', 'estado', 'ci', 'page', 'limit', 'sort_by', 'sort_order'],
  },
  {
    table: 'Controles Prenatales',
    prefix: '/api/controles-prenatales',
    idField: 'control_prenatal_id',
    filters: ['search', 'ci', 'nro_control', 'resultado', 'page', 'limit'],
  },
  {
    table: 'Partos',
    prefix: '/api/partos',
    idField: 'parto_id',
    filters: ['search', 'ci', 'tipo_parto', 'page', 'limit'],
  },
  {
    table: 'Controles Pediátricos',
    prefix: '/api/controles-pediatricos',
    idField: 'control_pediatrico_id',
    filters: ['search', 'ci', 'vacuna', 'resultado', 'page', 'limit'],
  },
  {
    table: 'Pagos',
    prefix: '/api/pagos',
    idField: 'pago_id',
    filters: ['search', 'ci', 'estado_pago', 'concepto_pago', 'page', 'limit'],
  },
  {
    table: 'Establecimientos',
    prefix: '/api/establecimientos',
    idField: null,
    filters: ['search', 'departamento', 'tipo', 'page', 'limit'],
  },
]

function EndpointCard({ ep }: { ep: (typeof endpoints)[0] }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base text-[#0F6E56]">
          {ep.table}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <Badge className="bg-[#0F6E56] shrink-0">GET</Badge>
            <code className="text-xs bg-muted px-2 py-1 rounded break-all">{ep.prefix}?page=1&limit=20</code>
          </div>
          <p className="text-muted-foreground pl-14 text-xs">
            Listado paginado. Filtros: {ep.filters.join(', ')}
          </p>
        </div>

        {ep.idField && (
          <div className="flex items-start gap-3">
            <Badge className="bg-[#27AE60] shrink-0">GET</Badge>
            <code className="text-xs bg-muted px-2 py-1 rounded break-all">{ep.prefix}/1</code>
          </div>
        )}

        <div className="flex items-start gap-3">
          <Badge variant="outline" className="shrink-0">GET</Badge>
          <code className="text-xs bg-muted px-2 py-1 rounded break-all">{ep.prefix}/download</code>
        </div>

        <div className="bg-muted/50 rounded p-3">
          <p className="text-xs font-mono text-muted-foreground">
            {`{ "data": [...], "pagination": { "page": 1, "limit": 20, "total": 0, "total_pages": 0 }, "system": "BJA", "table": "..." }`}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function DocsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#0F6E56]">API Documentation</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Endpoints REST read-only · CORS abierto · Base: <code className="bg-muted px-1 rounded">{BASE}</code>
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider">Schema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Badge className="bg-[#0F6E56]">GET</Badge>
            <code className="text-xs bg-muted px-2 py-1 rounded">/api/schema</code>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Retorna la estructura completa de todas las tablas con tipos de columnas.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {endpoints.map((ep) => (
          <EndpointCard key={ep.prefix} ep={ep} />
        ))}
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="font-semibold text-[#0F6E56]">Conectar desde Azure Data Factory</h2>
        <Card>
          <CardContent className="pt-4 space-y-2 text-sm">
            <p className="font-medium">1. Crear Linked Service (REST)</p>
            <ul className="text-muted-foreground space-y-1 pl-4 text-xs list-disc">
              <li>Type: <code>REST</code></li>
              <li>Base URL: <code>{BASE}/api</code></li>
              <li>Authentication: Anonymous</li>
            </ul>
            <p className="font-medium mt-3">2. Dataset de origen</p>
            <ul className="text-muted-foreground space-y-1 pl-4 text-xs list-disc">
              <li>Relative URL: <code>/inscripciones?page=1&limit=1000</code></li>
              <li>Pagination rules: <code>$.pagination.total_pages</code></li>
            </ul>
            <p className="font-medium mt-3">3. Descarga directa CSV</p>
            <ul className="text-muted-foreground space-y-1 pl-4 text-xs list-disc">
              <li>Use: <code>/inscripciones/download</code> para obtener todo el dataset</li>
              <li>Format: CSV con headers, UTF-8</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
