import type { ButtonHTMLAttributes } from 'react'

import type { Color } from '@/shared/styles/color'

export const chipViews = ['default', 'filter'] as const
export const chipSizes = [28, 34] as const

export type ChipView = (typeof chipViews)[number]
export type ChipSize = (typeof chipSizes)[number]

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> & {
    view?: ChipView
    size?: ChipSize
    isSelected?: boolean
    color?: Color
    showDot?: boolean
    count?: number | string
}
