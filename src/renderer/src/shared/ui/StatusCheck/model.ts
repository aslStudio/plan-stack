import type { ReactNode } from 'react'

export const statusCheckStatuses = ['todo', 'progress', 'done', 'backlog'] as const

export type StatusCheckStatus = (typeof statusCheckStatuses)[number]

export const statusCheckLabels: Record<StatusCheckStatus, string> = {
    todo: 'К выполнению',
    progress: 'В работе',
    done: 'Готово',
    backlog: 'В бэклоге'
}

export type StatusCheckProps = {
    status: StatusCheckStatus
    onChange: (status: Exclude<StatusCheckStatus, 'backlog'>) => void
    children?: ReactNode
    isArchived?: boolean
    disabled?: boolean
    className?: string
    title?: string
    'aria-label'?: string
}

export const getNextStatus = (
    status: Exclude<StatusCheckStatus, 'backlog'>
): Exclude<StatusCheckStatus, 'backlog'> => {
    if (status === 'todo') return 'progress'
    if (status === 'progress') return 'done'
    return 'todo'
}
