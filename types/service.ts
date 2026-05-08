export type ServiceAlignment = 'left' | 'right'

export type ServiceTier = Readonly<{
  name: string
  meta: string
  desc: string
  items: readonly string[]
}>

export type Service = Readonly<{
  id: string
  number: string
  title: string
  tagline: string
  summary: string
  accentHex: string
  panelClass: string
  align: ServiceAlignment
  tiers: readonly ServiceTier[]
}>

export type EngagementModel = Readonly<{
  label: string
  icon: string
  desc: string
}>
