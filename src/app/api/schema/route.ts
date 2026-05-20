import { NextResponse } from 'next/server'
import { corsHeaders } from '@/lib/api'

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders })
}

export async function GET() {
  const schema = {
    system: 'BJA',
    version: '1.0',
    tables: {
      bja_inscripciones: {
        primary_key: 'inscripcion_id',
        endpoint: '/api/inscripciones',
        columns: {
          inscripcion_id: { type: 'integer', nullable: false },
          ci_beneficiaria: { type: 'text', nullable: false },
          establecimiento_id: { type: 'integer', nullable: false },
          fecha_inscripcion: { type: 'text', nullable: false },
          semana_gestacion: { type: 'integer', nullable: true },
          estado: { type: 'text', nullable: false },
        },
      },
      bja_controles_prenatales: {
        primary_key: 'control_prenatal_id',
        endpoint: '/api/controles-prenatales',
        columns: {
          control_prenatal_id: { type: 'integer', nullable: false },
          ci_beneficiaria: { type: 'text', nullable: false },
          establecimiento_id: { type: 'integer', nullable: false },
          nro_control: { type: 'integer', nullable: false },
          fecha_control: { type: 'text', nullable: false },
          semana_gestacion: { type: 'integer', nullable: true },
          peso_madre_kg: { type: 'numeric(5,1)', nullable: true },
          presion_arterial: { type: 'text', nullable: true },
          resultado: { type: 'text', nullable: true },
        },
      },
      bja_partos: {
        primary_key: 'parto_id',
        endpoint: '/api/partos',
        columns: {
          parto_id: { type: 'integer', nullable: false },
          ci_madre: { type: 'text', nullable: false },
          ci_recien_nacido: { type: 'text', nullable: true },
          establecimiento_id: { type: 'integer', nullable: false },
          fecha_parto: { type: 'text', nullable: false },
          tipo_parto: { type: 'text', nullable: false },
          peso_nacimiento_kg: { type: 'numeric(4,2)', nullable: true },
          talla_nacimiento_cm: { type: 'numeric(5,1)', nullable: true },
        },
      },
      bja_controles_pediatricos: {
        primary_key: 'control_pediatrico_id',
        endpoint: '/api/controles-pediatricos',
        columns: {
          control_pediatrico_id: { type: 'integer', nullable: false },
          ci_nino: { type: 'text', nullable: false },
          ci_madre: { type: 'text', nullable: false },
          establecimiento_id: { type: 'integer', nullable: false },
          nro_control: { type: 'integer', nullable: false },
          fecha_control: { type: 'text', nullable: false },
          peso_nino_kg: { type: 'numeric(5,2)', nullable: true },
          talla_nino_cm: { type: 'numeric(5,1)', nullable: true },
          vacuna_aplicada: { type: 'text', nullable: true },
          resultado: { type: 'text', nullable: true },
        },
      },
      bja_pagos: {
        primary_key: 'pago_id',
        endpoint: '/api/pagos',
        columns: {
          pago_id: { type: 'integer', nullable: false },
          ci_beneficiaria: { type: 'text', nullable: false },
          concepto_pago: { type: 'text', nullable: false },
          monto_bs: { type: 'numeric(10,2)', nullable: false },
          fecha_pago: { type: 'text', nullable: false },
          estado_pago: { type: 'text', nullable: false },
          canal_pago: { type: 'text', nullable: true },
          nro_comprobante: { type: 'text', nullable: true },
        },
      },
      establecimientos_salud: {
        primary_key: 'establecimiento_id',
        endpoint: '/api/establecimientos',
        columns: {
          establecimiento_id: { type: 'integer', nullable: false },
          codigo_snis: { type: 'text', nullable: false },
          nombre: { type: 'text', nullable: false },
          tipo: { type: 'text', nullable: false },
          nivel_atencion: { type: 'text', nullable: false },
          municipio: { type: 'text', nullable: false },
          departamento: { type: 'text', nullable: false },
          red_salud: { type: 'text', nullable: true },
          estado: { type: 'text', nullable: false },
        },
      },
    },
  }

  return NextResponse.json(schema, { headers: corsHeaders })
}
