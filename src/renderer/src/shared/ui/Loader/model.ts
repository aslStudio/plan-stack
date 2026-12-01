import type { HTMLAttributes } from 'react'

import type { Color } from '@/shared/styles/color'

export type LoaderProps = Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    color?: Color
    size?: number
    isActive?: boolean
}
