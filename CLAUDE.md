# CLAUDE.md — Bono Juana Azurduy (BJA)

## Descripción del Proyecto

Sistema **Bono Juana Azurduy**, programa de incentivos económicos condicionados a controles de salud materno-infantil en Bolivia. Proyecto educativo para la materia de Data Warehouse — UCB.

Expone datos OLTP a través de dashboard web + endpoints REST read-only para que estudiantes extraigan datos vía Azure Data Factory.

**Dominio Vercel:** `bono-juana-azurduy.vercel.app`

---

## Stack Técnico

- **Framework:** Next.js 15+ (App Router, RSC)
- **UI:** shadcn/ui + Tailwind CSS
- **BD:** Supabase (PostgreSQL)
- **Tablas:** @tanstack/react-table
- **Gráficos:** recharts
- **Deploy:** Vercel
- **Lenguaje:** TypeScript estricto

---

## Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL=<url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<key>
```

---

## Esquema de Base de Datos

### Tabla: `bja_inscripciones`
```sql
CREATE TABLE bja_inscripciones (
  inscripcion_id SERIAL PRIMARY KEY,
  ci_beneficiaria TEXT NOT NULL,
  establecimiento_id INTEGER NOT NULL,
  fecha_inscripcion TEXT NOT NULL,
  semana_gestacion INTEGER,
  estado TEXT NOT NULL DEFAULT 'Activa'
);
CREATE INDEX idx_bja_insc_ci ON bja_inscripciones(ci_beneficiaria);
```

### Tabla: `bja_controles_prenatales`
```sql
CREATE TABLE bja_controles_prenatales (
  control_prenatal_id SERIAL PRIMARY KEY,
  ci_beneficiaria TEXT NOT NULL,
  establecimiento_id INTEGER NOT NULL,
  nro_control INTEGER NOT NULL,
  fecha_control TEXT NOT NULL,
  semana_gestacion INTEGER,
  peso_madre_kg NUMERIC(5,1),
  presion_arterial TEXT,
  resultado TEXT
);
CREATE INDEX idx_bja_cpre_ci ON bja_controles_prenatales(ci_beneficiaria);
```

### Tabla: `bja_partos`
```sql
CREATE TABLE bja_partos (
  parto_id SERIAL PRIMARY KEY,
  ci_madre TEXT NOT NULL,
  ci_recien_nacido TEXT,
  establecimiento_id INTEGER NOT NULL,
  fecha_parto TEXT NOT NULL,
  tipo_parto TEXT NOT NULL,
  peso_nacimiento_kg NUMERIC(4,2),
  talla_nacimiento_cm NUMERIC(5,1)
);
CREATE INDEX idx_bja_partos_ci ON bja_partos(ci_madre);
```

### Tabla: `bja_controles_pediatricos`
```sql
CREATE TABLE bja_controles_pediatricos (
  control_pediatrico_id SERIAL PRIMARY KEY,
  ci_nino TEXT NOT NULL,
  ci_madre TEXT NOT NULL,
  establecimiento_id INTEGER NOT NULL,
  nro_control INTEGER NOT NULL,
  fecha_control TEXT NOT NULL,
  peso_nino_kg NUMERIC(5,2),
  talla_nino_cm NUMERIC(5,1),
  vacuna_aplicada TEXT,
  resultado TEXT
);
CREATE INDEX idx_bja_cped_ci ON bja_controles_pediatricos(ci_nino);
```

### Tabla: `bja_pagos`
```sql
CREATE TABLE bja_pagos (
  pago_id SERIAL PRIMARY KEY,
  ci_beneficiaria TEXT NOT NULL,
  concepto_pago TEXT NOT NULL,
  monto_bs NUMERIC(10,2) NOT NULL,
  fecha_pago TEXT NOT NULL,
  estado_pago TEXT NOT NULL,
  canal_pago TEXT,
  nro_comprobante TEXT
);
CREATE INDEX idx_bja_pagos_ci ON bja_pagos(ci_beneficiaria);
CREATE INDEX idx_bja_pagos_estado ON bja_pagos(estado_pago);
```

### Tabla compartida: `establecimientos_salud`
```sql
CREATE TABLE establecimientos_salud (
  establecimiento_id SERIAL PRIMARY KEY,
  codigo_snis TEXT NOT NULL,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL,
  nivel_atencion TEXT NOT NULL,
  municipio TEXT NOT NULL,
  departamento TEXT NOT NULL,
  red_salud TEXT,
  estado TEXT NOT NULL DEFAULT 'Activo'
);
```

> **IMPORTANTE:** Los datos contienen errores intencionales. NO limpiar.

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Dashboard con stats de los 5 tipos de datos
│   ├── inscripciones/page.tsx
│   ├── controles-prenatales/page.tsx
│   ├── partos/page.tsx
│   ├── controles-pediatricos/page.tsx
│   ├── pagos/page.tsx
│   ├── establecimientos/page.tsx
│   ├── docs/page.tsx               # Documentación API
│   └── api/
│       ├── inscripciones/route.ts
│       ├── inscripciones/[id]/route.ts
│       ├── inscripciones/download/route.ts
│       ├── controles-prenatales/route.ts
│       ├── controles-prenatales/[id]/route.ts
│       ├── controles-prenatales/download/route.ts
│       ├── partos/route.ts
│       ├── partos/[id]/route.ts
│       ├── partos/download/route.ts
│       ├── controles-pediatricos/route.ts
│       ├── controles-pediatricos/[id]/route.ts
│       ├── controles-pediatricos/download/route.ts
│       ├── pagos/route.ts
│       ├── pagos/[id]/route.ts
│       ├── pagos/download/route.ts
│       ├── establecimientos/route.ts
│       ├── establecimientos/download/route.ts
│       └── schema/route.ts
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   ├── sidebar.tsx
│   │   └── footer.tsx
│   ├── dashboard/
│   │   ├── stats-cards.tsx
│   │   ├── charts.tsx
│   │   └── recent-records.tsx
│   ├── data-table/
│   │   ├── data-table.tsx
│   │   ├── columns/                # Columnas por tabla
│   │   ├── pagination.tsx
│   │   └── filters.tsx
│   └── docs/
│       └── endpoint-card.tsx
├── lib/
│   ├── supabase.ts
│   └── utils.ts
└── types/
    └── database.ts
```

---

## Páginas

### Dashboard (`/`)
- **Stats cards (6):** Total inscripciones, controles prenatales, partos registrados, controles pediátricos, pagos realizados, monto total pagado en Bs
- **Gráfico línea:** Controles por mes (prenatales vs pediátricos)
- **Gráfico barras:** Pagos por estado (Pagado, Pendiente, Rechazado, Anulado)
- **Gráfico pie:** Tipos de parto (Natural vs Cesárea)
- **Sidebar:** Links a cada tabla + docs
- **Colores:** Verde esmeralda (#0F6E56) como acento — salud materno-infantil

### Visor de cada tabla (`/inscripciones`, `/controles-prenatales`, etc.)
- Tabla interactiva con tanstack
- Paginación 20/página
- Filtros: por fecha, CI, estado, establecimiento según corresponda
- Botón CSV download
- Click en fila → sheet lateral con detalle completo

### Documentación (`/docs`)
- Card por cada endpoint (6 tablas × 3 endpoints + schema = 19 endpoints)
- Ejemplo de request/response
- Sección "Cómo conectar desde Azure Data Factory"

---

## API Endpoints

Cada tabla tiene 3 endpoints:

| Endpoint | Descripción |
|----------|-------------|
| `GET /api/{tabla}` | Listado paginado con filtros |
| `GET /api/{tabla}/{id}` | Registro individual |
| `GET /api/{tabla}/download` | CSV completo |
| `GET /api/schema` | Estructura de todas las tablas |

**Tablas disponibles:** `inscripciones`, `controles-prenatales`, `partos`, `controles-pediatricos`, `pagos`, `establecimientos`

**Query params comunes:** `page`, `limit`, `search`, `sort_by`, `sort_order`

**Filtros específicos por tabla:**
- inscripciones: `estado`, `ci`
- controles-prenatales: `ci`, `nro_control`, `resultado`
- partos: `ci`, `tipo_parto`
- controles-pediatricos: `ci`, `vacuna`
- pagos: `ci`, `estado_pago`, `concepto_pago`

**Response estándar:**
```json
{
  "data": [...],
  "pagination": { "page": 1, "limit": 20, "total": 12500, "total_pages": 625 },
  "system": "BJA",
  "table": "controles_prenatales"
}
```

**CORS habilitado en todos los endpoints.**

---

## Convenciones

1. TypeScript estricto, no `any`
2. Server Components por defecto, `"use client"` solo cuando necesario
3. shadcn/ui para todos los componentes UI
4. CORS abierto en todos los API routes
5. Error handling con try/catch, respuestas `{ error: string }`
6. Colores: verde (#0F6E56, #27AE60, #E8F8F5) para identidad BJA

---

## Comandos

```bash
npx create-next-app@latest bono-juana-azurduy --typescript --tailwind --eslint --app --src-dir
cd bono-juana-azurduy
npx shadcn@latest init
npx shadcn@latest add card table button badge sheet dialog tabs input select separator skeleton dropdown-menu
npm install @tanstack/react-table @supabase/supabase-js recharts
```
