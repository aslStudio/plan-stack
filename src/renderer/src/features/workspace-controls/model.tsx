import React, { createContext, useContext, useEffect, useState } from 'react'

import { type GroupColor, groupColors, useGroupsQuery } from '@/entities/group'
import type { TaskPriority } from '@/entities/task'

import { dateKey } from '@/shared/lib/date'

export type Editor = 'task' | 'group' | 'habit' | 'goal' | 'block' | null

function useWorkspaceControlsState() {
    const groups = useGroupsQuery()
    const [activeBlock, setActiveBlock] = useState('')
    const [editor, setEditor] = useState<Editor>(null)
    const [error, setError] = useState('')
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
    const [color, setColor] = useState<GroupColor>(groupColors[0])

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent): void => {
            if (event.key === 'Escape') {
                setEditor(null)
                setActiveBlock('')
            }
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'n') {
                event.preventDefault()
                openEditor('task')
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [groups.data])

    function openEditor(kind: Editor): void {
        setTitle('')
        setDescription('')
        setGroupId(groups.data?.[0]?.id ?? '')
        setGoalId('')
        setTargetCount(1)
        setPriority('p2')
        setScheduledDate(dateKey())
        setStartTime('')
        setEndTime('')
        setCalendarEnabled(false)
        setColor(groupColors[(groups.data?.length ?? 0) % groupColors.length])
        setEditor(kind)
    }

    return {
        activeBlock,
        setActiveBlock,
        editor,
        setEditor,
        error,
        setError,
        openEditor,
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
        setColor
    }
}

type WorkspaceControls = ReturnType<typeof useWorkspaceControlsState>
const context = createContext<WorkspaceControls | null>(null)

export const WorkspaceControlsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const value = useWorkspaceControlsState()
    return <context.Provider value={value}>{children}</context.Provider>
}

export function useWorkspaceControls(): WorkspaceControls {
    const value = useContext(context)
    if (!value) throw new Error('WorkspaceControlsProvider is missing')
    return value
}
