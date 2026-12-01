import type { HTMLAttributes } from 'react'

import type { Color } from '@/shared/styles/color'

export const dotSizes = [6, 7, 8, 10] as const

export type DotProps = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
    size?: number
    color?: Color
}
