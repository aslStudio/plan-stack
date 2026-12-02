import React from 'react'

import { HomePage, HomePageSkeleton } from '@/pages/home'

import { useTodayContext } from '@/entities/today'

import { useHomeSections } from '../useHomeSections'

export const HomePageProcess: React.FC = () => {
    const { snapshot, dayTasks, view, grouping, updatePreferences, openEditor } = useTodayContext()
    const { sections, dropTask } = useHomeSections()
    const doneCount = dayTasks.filter((task) => task.status === 'done').length
    const workCount = dayTasks.filter((task) => task.status === 'in-progress').length

    if (!snapshot) return <HomePageSkeleton />

    return (
        <HomePage
            header={{
                dayTasks,
                doneCount,
                workCount,
                view,
                grouping,
                onViewChange: (nextView) => updatePreferences({ view: nextView }),
                onGroupingChange: (nextGrouping) => updatePreferences({ grouping: nextGrouping }),
                onAddTask: () => openEditor('task')
            }}
            tasks={{
                sections,
                view,
                onDropTask: dropTask,
                onAddTask: () => openEditor('task')
            }}
        />
    )
}
