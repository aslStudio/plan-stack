import type { HTMLAttributes } from 'react'

import type { Color } from '@/shared/styles/color'

export const priorityLevels = ['p1', 'p2', 'p3'] as const

export type PriorityLevel = (typeof priorityLevels)[number]

export const priorityConfig: Record<
    PriorityLevel,
    { color: Color; textColor: Color; label: string }
> = {
    p1: { color: 'prio-high', textColor: 'prio-high-text', label: 'высокий' },
    p2: { color: 'prio-medium', textColor: 'prio-medium-text', label: 'средний' },
    p3: { color: 'prio-low', textColor: 'prio-low-text', label: 'низкий' }
}

export type PriorityFlagProps = HTMLAttributes<HTMLSpanElement> & {
    level: PriorityLevel
}
