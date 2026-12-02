import { useEffect, useRef, useState } from 'react'

import {
    type CalendarBlock,
    type GroupColor,
    type TaskGroup,
    type TaskPriority,
    type TodayChange,
    type TodayCollection,
    type TodayPatch,
    activeRecords,
    groupColors,
    normalizeGroupColor
} from './model'
import { useTodayData } from './useTodayData'

export const palette = groupColors

export function dateKey(offset = 0): string {
    const date = new Date()
    date.setDate(date.getDate() + offset)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export type Editor = 'task' | 'group' | 'habit' | 'goal' | 'block' | null

export function useTodayWorkspace() {
    const searchRef = useRef<HTMLInputElement>(null)
    const { snapshot, loadError, write } = useTodayData()
    const [now, setNow] = useState(new Date())
    const [error, setError] = useState('')
    const [editor, setEditor] = useState<Editor>(null)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [groupId, setGroupId] = useState('')
    const [goalId, setGoalId] = useState('')
    const [targetCount, setTargetCount] = useState(1)
    const [priority, setPriority] = useState<TaskPriority>('p2')
    const [scheduledDate, setScheduledDate] = useState(dateKey())
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')
    const [calendarEnabled, setCalendarEnabled] = useState(false)
    const [color, setColor] = useState<GroupColor>(palette[0])
    const [selectedGroup, setSelectedGroup] = useState('')
    const [search, setSearch] = useState('')
    const [activeBlock, setActiveBlock] = useState('')

    useEffect(() => {
        const timer = window.setInterval(() => setNow(new Date()), 60_000)
        return () => window.clearInterval(timer)
    }, [])

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent): void => {
            if (event.key === 'Escape') {
                setEditor(null)
                setActiveBlock('')
            }
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'n') {
                event.preventDefault()
                setEditor('task')
            }
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault()
                searchRef.current?.focus()
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    const data = snapshot?.data
    const groups = activeRecords(data?.groups ?? []).sort((a, b) => a.order - b.order)
    const goals = activeRecords(data?.goals ?? []).sort(
        (a, b) => Number(b.pinned) - Number(a.pinned) || a.order - b.order
    )
    const tasks = activeRecords(data?.tasks ?? []).sort((a, b) => a.order - b.order)
    const habits = activeRecords(data?.habits ?? []).sort((a, b) => a.order - b.order)
    const preferences = activeRecords(data?.preferences ?? [])[0]
    const view = preferences?.view ?? 'list'
    const grouping = preferences?.grouping ?? 'status'
    const dayTasks = tasks.filter((task) => task.scheduledDate === dateKey())
    const timedTasks: CalendarBlock[] = dayTasks
        .filter((task) => task.startTime && task.endTime && !task.calendarBlockId)
        .map((task) => ({
            id: `task:${task.id}`,
            updatedAt: task.updatedAt,
            kind: 'task',
            title: task.title,
            date: dateKey(),
            startTime: task.startTime!,
            endTime: task.endTime!,
            groupId: task.groupId,
            taskId: task.id
        }))
    const blocks = [
        ...activeRecords(data?.calendarBlocks ?? []).filter((block) => block.date === dateKey()),
        ...timedTasks
    ].sort((a, b) => a.startTime.localeCompare(b.startTime))
    const backlog = tasks.filter((task) => !task.scheduledDate)
    const groupFor = (id?: string): TaskGroup | undefined => groups.find((group) => group.id === id)

    async function change<K extends TodayCollection>(
        collection: K,
        record: TodayPatch<K>
    ): Promise<void> {
        try {
            await write({ collection, record } as TodayChange)
            setError('')
        } catch {
            setError('Не удалось сохранить изменения')
        }
    }

    function updatePreferences(record: Record<string, unknown>): void {
        void change('preferences', {
            id: preferences?.id ?? 'today-preferences',
            view,
            grouping,
            ...record
        })
    }

    function openEditor(kind: Editor): void {
        setTitle('')
        setDescription('')
        setGroupId(groups[0]?.id ?? '')
        setGoalId('')
        setTargetCount(1)
        setPriority('p2')
        setScheduledDate(dateKey())
        setStartTime('')
        setEndTime('')
        setCalendarEnabled(false)
        setColor(palette[groups.length % palette.length])
        setEditor(kind)
    }

    function create(): void {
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
        if (editor === 'task')
            void change('tasks', {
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
        if (editor === 'group') void change('groups', { id, name, color, order: groups.length })
        if (editor === 'habit')
            void change('habits', {
                id,
                title: name,
                groupId: groupId || undefined,
                order: habits.length
            })
        if (editor === 'goal')
            void change('goals', {
                id,
                title: name,
                groupId: groupId || undefined,
                targetCount,
                pinned: false,
                order: goals.length
            })
        if (editor === 'block') {
            void change('calendarBlocks', {
                id,
                kind: groupId ? 'group' : 'task',
                title: name,
                date: scheduledDate,
                startTime,
                endTime,
                groupId: groupId || undefined
            })
        }
        setEditor(null)
    }

    async function createGroup(name: string, nextColor: string): Promise<string> {
        const id = crypto.randomUUID()
        await write({
            collection: 'groups',
            record: { id, name, color: normalizeGroupColor(nextColor), order: groups.length }
        })
        return id
    }

    return {
        searchRef,
        snapshot,
        now,
        error: error || loadError,
        setError,
        editor,
        setEditor,
        title,
        setTitle,
        description,
        setDescription,
        groupId,
        setGroupId,
        goalId,
        setGoalId,
        targetCount,
        setTargetCount,
        priority,
        setPriority,
        scheduledDate,
        setScheduledDate,
        startTime,
        setStartTime,
        endTime,
        setEndTime,
        calendarEnabled,
        setCalendarEnabled,
        color,
        setColor,
        selectedGroup,
        setSelectedGroup,
        search,
        setSearch,
        activeBlock,
        setActiveBlock,
        data,
        groups,
        goals,
        tasks,
        habits,
        preferences,
        view,
        grouping,
        dayTasks,
        blocks,
        backlog,
        groupFor,
        change,
        updatePreferences,
        openEditor,
        create,
        createGroup
    }
}

export type TodayWorkspaceState = ReturnType<typeof useTodayWorkspace>
