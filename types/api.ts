import type { ParcelIdentifier } from './parcel'
import type { Report } from './report'

// ─── POST /api/reports ────────────────────────────────────────
export type CreateReportRequest = {
  parcel_id: string // full cadastral ID from ULDK
  parcel_address: string // human-readable address for UI
}

export type CreateReportResponse = {
  report_id: string
}

// ─── GET /api/reports/[id] ────────────────────────────────────
export type GetReportResponse = {
  report: Report
}

// ─── POST /api/parcels/lookup — resolve address/coords to ID ──
export type LookupParcelByAddressRequest = {
  address: string
}

export type LookupParcelByCoordsRequest = {
  lat: number
  lng: number
}

export type LookupParcelByNumberRequest = {
  parcel_number: string // e.g. "130/1"
  commune: string
}

export type LookupParcelRequest =
  | LookupParcelByAddressRequest
  | LookupParcelByCoordsRequest
  | LookupParcelByNumberRequest

export type LookupParcelResponse = {
  parcel: ParcelIdentifier
  address: string // resolved human-readable address
}

// ─── Generic API error ────────────────────────────────────────
export type ApiError = {
  error: string
  code?: string
}
