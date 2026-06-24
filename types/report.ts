import type { Database } from './database.types'

// ─── DB aliases ───────────────────────────────────────────────
export type ReportRow = Database['public']['Tables']['reports']['Row']
export type ReportInsert = Database['public']['Tables']['reports']['Insert']

// ─── Enums (mirrored from DB) ─────────────────────────────────
export type ReportStatus = Database['public']['Enums']['report_status']
export type SectionStatus = Database['public']['Enums']['section_status']

// ─── Score ────────────────────────────────────────────────────
export type ReportScore = {
  overall: number // 0–10, one decimal place
  legal: number
  infrastructure: number
  physical: number
  environment: number
  location: number
}

// ─── Section ──────────────────────────────────────────────────
export type ReportSection = {
  status: SectionStatus
  summary: string // 1–2 sentences — visible in preview
  narration: string // full paragraph for PDF
  red_flags: string[] // empty array if none
  data_missing: string[] // which sources failed to fetch
}

// ─── Section: Summary (extends base with score + pros/cons) ───
export type SummarySection = ReportSection & {
  score: ReportScore
  pros: string[] // top 3 advantages
  cons: string[] // top 3 risks
}

// ─── All sections ─────────────────────────────────────────────
export type ReportSections = {
  summary: SummarySection
  legal: ReportSection
  restrictions: ReportSection
  infrastructure: ReportSection
  physical: ReportSection
  geology: ReportSection
  surroundings: ReportSection
  financial: ReportSection
}

// ─── Full report (parsed from DB jsonb) ───────────────────────
export type Report = Omit<ReportRow, 'score' | 'sections'> & {
  score: ReportScore | null
  sections: ReportSections | null
}
