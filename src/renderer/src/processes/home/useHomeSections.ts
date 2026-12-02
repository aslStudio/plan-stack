import React from 'react'

import { useTodayContext } from '@/entities/today'
import type { TaskStatus } from '@/entities/today'

const statuses: TaskStatus[] = ['in-progress', 'todo', 'done']
const statusNames: Record<TaskStatus, string> = {
    'in-progress': 'В работе',
    todo: 'К выполнению',
    done: 'Готово'
}

export function useHomeSections() {
    const { grouping, groups, dayTasks, selectedGroup, search, view, tasks, change } =
        useTodayContext()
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
        if (tasks.some((task) => task.id === taskId)) {
            void change(
                'tasks',
                grouping === 'status'
                    ? { id: taskId, status: id as TaskStatus }
                    : { id: taskId, groupId: id === 'ungrouped' ? undefined : id }
            )
        }
    }

    return { sections, dropTask }
}
