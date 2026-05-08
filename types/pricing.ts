export type PricingTone = 'violet' | 'cyan' | 'blue' | 'pink' | 'mint'

export type PricingItem = {
  service: string
  price: string
  note?: string
  description?: string
  includes?: string
}

export type PricingPhase = {
  id: string
  phase: string
  eyebrow: string
  title: string
  description: string
  items: readonly PricingItem[]
  totalLabel?: string
  totalPrice?: string
  totalNote?: string
  tone: PricingTone
}

export type PricingBundle = {
  name: string
  includes: string
  price: string
  tag?: string
  highlighted?: boolean
}
