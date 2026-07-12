export type FodmapLevel = "low" | "high"

export interface FodmapDetails {
  oligos: number
  fructose: number
  polyols: number
  lactose: number
}

export interface FodmapItem {
  id: string
  name: string
  fodmap: FodmapLevel
  category: string
  qty?: string
  details: FodmapDetails
}

export type FodmapRepository = FodmapItem[]