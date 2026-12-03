import type { RecordBase } from '@/shared/lib/record'

export const groupColors = [
    'group-work',
    'group-study',
    'group-health',
    'group-home',
    'group-teal',
    'group-orange',
    'group-sky',
    'group-purple',
    'group-slate'
] as const

export type GroupColor = (typeof groupColors)[number]

export type TaskGroup = RecordBase & {
    name: string
    color: GroupColor
    order: number
}

export function normalizeGroupColor(color: string): GroupColor {
    const legacy: Record<string, GroupColor> = {
        '#3B82F6': 'group-work',
        '#EC4899': 'group-study',
        '#10B981': 'group-health',
        '#EAB308': 'group-home',
        '#14B8A6': 'group-teal',
        '#F97316': 'group-orange',
        '#A855F7': 'group-purple',
        '#64748B': 'group-slate'
    }

    return (
        groupColors.find((item) => item === color) ?? legacy[color.toUpperCase()] ?? 'group-slate'
    )
}
