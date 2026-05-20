export interface Inscripcion {
  inscripcion_id: number
  ci_beneficiaria: string
  establecimiento_id: number
  fecha_inscripcion: string
  semana_gestacion: number | null
  estado: string
}

export interface ControlPrenatal {
  control_prenatal_id: number
  ci_beneficiaria: string
  establecimiento_id: number
  nro_control: number
  fecha_control: string
  semana_gestacion: number | null
  peso_madre_kg: number | null
  presion_arterial: string | null
  resultado: string | null
}

export interface Parto {
  parto_id: number
  ci_madre: string
  ci_recien_nacido: string | null
  establecimiento_id: number
  fecha_parto: string
  tipo_parto: string
  peso_nacimiento_kg: number | null
  talla_nacimiento_cm: number | null
}

export interface ControlPediatrico {
  control_pediatrico_id: number
  ci_nino: string
  ci_madre: string
  establecimiento_id: number
  nro_control: number
  fecha_control: string
  peso_nino_kg: number | null
  talla_nino_cm: number | null
  vacuna_aplicada: string | null
  resultado: string | null
}

export interface Pago {
  pago_id: number
  ci_beneficiaria: string
  concepto_pago: string
  monto_bs: number
  fecha_pago: string
  estado_pago: string
  canal_pago: string | null
  nro_comprobante: string | null
}

export interface EstablecimientoSalud {
  establecimiento_id: number
  codigo_snis: string
  nombre: string
  tipo: string
  nivel_atencion: string
  municipio: string
  departamento: string
  red_salud: string | null
  estado: string
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  total_pages: number
}

export interface ApiResponse<T> {
  data: T[]
  pagination: PaginationMeta
  system: string
  table: string
}
