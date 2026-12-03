import React from 'react'
import { useLocation } from 'react-router'

import { HomePage, HomePageSkeleton } from '@/pages/home'

import { useWorkspaceControls } from '@/features/workspace-controls'

import { useGroupsQuery } from '@/entities/group'
import {
    type TodayGrouping,
    type TodayView,
    usePreferencesQuery,
    useUpsertPreferencesMutation
} from '@/entities/preference'
import { type Task, useTasksQuery, useUpsertTaskMutation } from '@/entities/task'

import { dateKey } from '@/shared/lib/date'
import { TransitionFade } from '@/shared/ui/TransitionFade'

import { useHomeSections } from '../useHomeSections'

export const HomePageProcess: React.FC = () => {
    const { search: routeSearch } = useLocation()
    const filters = new URLSearchParams(routeSearch)
    const tasks = useTasksQuery()
    const groups = useGroupsQuery()
    const preferences = usePreferencesQuery()
    const taskMutation = useUpsertTaskMutation()
    const preferenceMutation = useUpsertPreferencesMutation()
    const { openEditor, setError } = useWorkspaceControls()
    const selectedGroup = filters.get('group') ?? ''
    const search = filters.get('search') ?? ''
    const view = preferences.data?.[0]?.view ?? 'list'
    const grouping = preferences.data?.[0]?.grouping ?? 'status'
    const dayTasks = tasks.data?.filter((task) => task.scheduledDate === dateKey()) ?? []
    const doneCount = dayTasks.filter((task) => task.status === 'done').length
    const workCount = dayTasks.filter((task) => task.status === 'in-progress').length

    function updateTask(id: string, patch: Partial<Task>): void {
        void taskMutation
            .mutateAsync({ id, ...patch })
            .catch(() => setError('Не удалось сохранить задачу'))
    }

    function updatePreferences(patch: { view?: TodayView; grouping?: TodayGrouping }): void {
        void preferenceMutation
            .mutateAsync({
                id: preferences.data?.[0]?.id ?? 'today-preferences',
                view,
                grouping,
                ...patch
            })
            .catch(() => setError('Не удалось сохранить настройки'))
    }

    const { sections, dropTask } = useHomeSections({
        grouping,
        groups: groups.data ?? [],
        dayTasks,
        selectedGroup,
        search,
        view,
        onChangeTask: updateTask
    })

    return (
        <TransitionFade
            animationKey={
                tasks.isLoading || groups.isLoading || preferences.isLoading ? 'loading' : 'content'
            }
        >
            {tasks.isLoading || groups.isLoading || preferences.isLoading ? (
                <HomePageSkeleton />
            ) : (
                <HomePage
                    header={{
                        dayTasks,
                        doneCount,
                        workCount,
                        view,
                        grouping,
                        onViewChange: (nextView) => updatePreferences({ view: nextView }),
                        onGroupingChange: (nextGrouping) =>
                            updatePreferences({ grouping: nextGrouping }),
                        onAddTask: () => openEditor('task')
                    }}
                    tasks={{
                        sections,
                        view,
                        onDropTask: dropTask,
                        onAddTask: () => openEditor('task')
                    }}
                />
            )}
        </TransitionFade>
    )
}
