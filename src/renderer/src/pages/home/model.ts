import type React from 'react'

import type { TodayGrouping, TodayView } from '@/entities/preference'
import type { Task } from '@/entities/task'

export type HomeTaskSection = {
    id: string
    title: string
    color: string
    items: Task[]
}

export type TodayHeaderProps = {
    dayTasks: Task[]
    doneCount: number
    workCount: number
    view: TodayView
    grouping: TodayGrouping
    onViewChange: (view: TodayView) => void
    onGroupingChange: (grouping: TodayGrouping) => void
    onAddTask: () => void
}

export type TasksSectionProps = {
    sections: HomeTaskSection[]
    view: TodayView
    onDropTask: (event: React.DragEvent, id: string) => void
    onAddTask: () => void
}

export type HomePageProps = {
    header: TodayHeaderProps
    tasks: TasksSectionProps
}
