// ─── Parcel identifier returned by ULDK API ───────────────────
export type ParcelIdentifier = {
  id: string // full cadastral ID, e.g. "141201_1.0001.AR_1.1/2"
  voivodeship: string
  county: string
  commune: string
  precinct: string // obręb
  parcel_number: string
}

// ─── Raw data collected from all external APIs ────────────────
export type ParcelRawData = {
  identifier: ParcelIdentifier
  egib: EGiBData | null
  isok: ISOKData | null
  geoportal: GeoportalData | null
  pig: PIGData | null
  osm: OSMData | null
  fetched_at: string // ISO 8601
}

// ─── EGiB — cadastral registry ────────────────────────────────
export type EGiBData = {
  area_m2: number
  land_use: string // użytek gruntowy, e.g. "RIVa", "B", "Ls"
  soil_class: string | null // klasa bonitacyjna
  ownership_form: string // forma własności
  book_number: string | null // numer księgi wieczystej
}

// ─── ISOK — flood zones ───────────────────────────────────────
export type ISOKData = {
  flood_zone_100y: boolean
  flood_zone_500y: boolean
  flood_risk_level: 'none' | 'low' | 'medium' | 'high'
}

// ─── Geoportal — planning, nature, infrastructure ─────────────
export type GeoportalData = {
  mpzp_exists: boolean
  mpzp_designation: string | null // e.g. "MN", "U", "ML"
  natura_2000: boolean
  landscape_park: boolean
  heritage_zone: boolean // strefa WKZ
  power_lines_hn: boolean // linie WN
  power_lines_mn: boolean // linie SN
  road_reserve: boolean // rezerwa pod drogę
}

// ─── PIG — geology and groundwater ───────────────────────────
export type PIGData = {
  soil_type: string | null // e.g. "piasek", "glina", "torf"
  groundwater_depth_m: number | null
  landslide_risk: boolean // SOPO
}

// ─── OSM — points of interest and roads ──────────────────────
export type OSMData = {
  road_access: 'public' | 'private' | 'none'
  road_surface: 'paved' | 'unpaved' | 'unknown'
  distance_to_city_center_km: number | null
  nearest_school_km: number | null
  nearest_shop_km: number | null
  public_transport_stop_km: number | null
  railway_km: number | null
  national_road_km: number | null
}
