import type { CSSProperties, HTMLAttributes } from 'react'

import type { Color } from '@/shared/styles/color'

export const textSizes = [
    'display',
    'title-lg',
    'title',
    'heading',
    'stat',
    'body-strong',
    'body-medium',
    'body',
    'caption',
    'overline',
    'mono'
] as const

export const textWeights = ['regular', 'medium', 'semibold', 'bold'] as const
export const textAligns = ['left', 'center', 'right'] as const

export type TextSize = (typeof textSizes)[number]
export type TextWeight = (typeof textWeights)[number]
export type TextAlign = (typeof textAligns)[number]
export type TextElement = 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'small' | 'strong'

export type TheTextProps = Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    as?: TextElement
    size?: TextSize
    weight?: TextWeight
    color?: Color
    nativeColor?: CSSProperties['color']
    align?: TextAlign
    numberOfLines?: number
    isCrossed?: boolean
}

export type TheTextSkeletonProps = {
    size?: TextSize
    width?: CSSProperties['width']
    className?: string
}
