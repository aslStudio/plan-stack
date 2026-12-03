import { useUpsertCalendarBlockMutation } from '@/entities/calendar'
import { useUpsertGoalMutation } from '@/entities/goal'
import { normalizeGroupColor, useGroupsQuery, useUpsertGroupMutation } from '@/entities/group'
import { useHabitsQuery, useUpsertHabitMutation } from '@/entities/habit'
import { useUpsertTaskMutation } from '@/entities/task'

import { useWorkspaceControls } from './model'

export function useEditorActions() {
    const controls = useWorkspaceControls()
    const groups = useGroupsQuery()
    const habits = useHabitsQuery()
    const taskMutation = useUpsertTaskMutation()
    const groupMutation = useUpsertGroupMutation()
    const habitMutation = useUpsertHabitMutation()
    const goalMutation = useUpsertGoalMutation()
    const calendarMutation = useUpsertCalendarBlockMutation()

    async function createGroup(name: string, color: string): Promise<string> {
        const id = crypto.randomUUID()
        await groupMutation.mutateAsync({
            id,
            name,
            color: normalizeGroupColor(color),
            order: groups.data?.length ?? 0
        })
        return id
    }

    async function create(): Promise<void> {
        const {
            editor,
            title,
            description,
            groupId,
            goalId,
            targetCount,
            priority,
            scheduledDate,
            startTime,
            endTime,
            calendarEnabled,
            color,
            setError,
            setEditor
        } = controls
        const name = title.trim()
        if (!name || !editor) return

        if (
            (editor === 'block' || (editor === 'task' && calendarEnabled)) &&
            (!startTime || !endTime || endTime <= startTime)
        ) {
            setError('Проверьте время начала и окончания')
            return
        }

        const id = crypto.randomUUID()

        try {
            switch (editor) {
                case 'task':
                    await taskMutation.mutateAsync({
                        id,
                        title: name,
                        description: description.trim(),
                        status: 'todo',
                        priority,
                        groupId: groupId || undefined,
                        goalId: goalId || undefined,
                        scheduledDate: scheduledDate || undefined,
                        startTime: calendarEnabled ? startTime || undefined : undefined,
                        endTime: calendarEnabled ? endTime || undefined : undefined,
                        order: Date.now()
                    })
                    break
                case 'group':
                    await groupMutation.mutateAsync({
                        id,
                        name,
                        color,
                        order: groups.data?.length ?? 0
                    })
                    break
                case 'habit':
                    await habitMutation.mutateAsync({
                        id,
                        title: name,
                        groupId: groupId || undefined,
                        order: habits.data?.length ?? 0
                    })
                    break
                case 'goal':
                    await goalMutation.mutateAsync({
                        id,
                        title: name,
                        groupId: groupId || undefined,
                        targetCount,
                        pinned: false,
                        order: Date.now()
                    })
                    break
                case 'block':
                    await calendarMutation.mutateAsync({
                        id,
                        kind: groupId ? 'group' : 'task',
                        title: name,
                        date: scheduledDate,
                        startTime,
                        endTime,
                        groupId: groupId || undefined
                    })
                    break
            }
            setError('')
            setEditor(null)
        } catch {
            setError('Не удалось сохранить изменения')
        }
    }

    return { create, createGroup }
}
