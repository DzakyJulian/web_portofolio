export const pastelBackgrounds = {
  yellow: 'bg-sticky-yellow',
  mint: 'bg-sticky-mint',
  peach: 'bg-sticky-peach',
  sky: 'bg-sticky-sky',
  pink: 'bg-sticky-pink',
} as const

export type PastelColor = keyof typeof pastelBackgrounds
