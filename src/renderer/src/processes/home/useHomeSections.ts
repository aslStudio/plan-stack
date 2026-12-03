import React from 'react'

import type { TaskGroup } from '@/entities/group'
import type { TodayGrouping, TodayView } from '@/entities/preference'
import type { Task, TaskStatus } from '@/entities/task'

type Params = {
    grouping: TodayGrouping
    groups: TaskGroup[]
    dayTasks: Task[]
    selectedGroup: string
    search: string
    view: TodayView
    onChangeTask: (id: string, patch: Partial<Task>) => void
}

const statuses: TaskStatus[] = ['in-progress', 'todo', 'done']
const statusNames: Record<TaskStatus, string> = {
    'in-progress': 'В работе',
    todo: 'К выполнению',
    done: 'Готово'
}

export function useHomeSections({
    grouping,
    groups,
    dayTasks,
    selectedGroup,
    search,
    view,
    onChangeTask
}: Params) {
    const visibleTasks = dayTasks.filter(
        (task) =>
            (!selectedGroup || task.groupId === selectedGroup) &&
            task.title.toLocaleLowerCase('ru-RU').includes(search.toLocaleLowerCase('ru-RU'))
    )

    const sections =
        grouping === 'status'
            ? statuses.map((status) => ({
                  id: status,
                  title: statusNames[status],
                  color:
                      status === 'in-progress'
                          ? 'var(--accent)'
                          : status === 'done'
                            ? '#10B981'
                            : 'var(--muted)',
                  items: visibleTasks.filter((task) => task.status === status)
              }))
            : [
                  ...groups.map((group) => ({
                      id: group.id,
                      title: group.name,
                      color: `var(--${group.color})`,
                      items: visibleTasks.filter((task) => task.groupId === group.id)
                  })),
                  {
                      id: 'ungrouped',
                      title: 'Без группы',
                      color: 'var(--muted)',
                      items: visibleTasks.filter((task) => !task.groupId)
                  }
              ].filter((section) => section.items.length || view === 'kanban')

    function dropTask(event: React.DragEvent, id: string): void {
        event.preventDefault()
        const taskId = event.dataTransfer.getData('text/plain')
        if (dayTasks.some((task) => task.id === taskId)) {
            onChangeTask(
                taskId,
                grouping === 'status'
                    ? { status: id as TaskStatus }
                    : { groupId: id === 'ungrouped' ? undefined : id }
            )
        }
    }

    return { sections, dropTask }
}
