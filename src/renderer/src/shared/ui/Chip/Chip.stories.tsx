import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { colors } from '@/shared/styles/color'
import type { Color } from '@/shared/styles/color'

import { Chip } from './Chip'
import { chipSizes, chipViews } from './model'
import type { ChipProps, ChipView } from './model'

const meta = {
    title: 'Shared/Chip',
    component: Chip,
    args: {
        children: 'Сегодня',
        view: 'default',
        size: 28,
        color: 'accent',
        isSelected: true
    },
    argTypes: {
        view: { control: 'select', options: chipViews },
        size: { control: 'select', options: chipSizes },
        color: { control: 'select', options: colors },
        isSelected: { control: 'boolean' },
        showDot: { control: 'boolean' }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Chip>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveChip: React.FC<ChipProps> = (props) => {
    const [selected, setSelected] = useState(props.isSelected)

    return <Chip {...props} isSelected={selected} onClick={() => setSelected((value) => !value)} />
}

export const Playground: Story = {
    render: (args) => <InteractiveChip {...args} />
}

type ChipOption = {
    id: string
    label: string
    color?: Color
    count?: number
    showDot?: boolean
}

const ChipGroup: React.FC<{
    label: string
    options: ChipOption[]
    initialValue: string
    view?: ChipView
}> = ({ label, options, initialValue, view }) => {
    const [value, setValue] = useState(initialValue)

    return (
        <div role="group" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {options.map((option) => (
                <Chip
                    key={option.id}
                    view={view}
                    color={option.color}
                    count={option.count}
                    showDot={option.showDot}
                    isSelected={value === option.id}
                    onClick={() => setValue(option.id)}
                >
                    {option.label}
                </Chip>
            ))}
        </div>
    )
}

export const Examples: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 12 }}>
            <ChipGroup
                label="Группа"
                initialValue="work"
                options={[
                    { id: 'work', label: 'Работа', color: 'group-work', showDot: true },
                    { id: 'study', label: 'Учёба', color: 'group-study', showDot: true },
                    { id: 'health', label: 'Здоровье', color: 'group-health', showDot: true },
                    { id: 'home', label: 'Дом', color: 'group-home', showDot: true }
                ]}
            />
            <ChipGroup
                label="Когда"
                initialValue="today"
                options={[
                    { id: 'today', label: 'Сегодня' },
                    { id: 'tomorrow', label: 'Завтра' },
                    { id: 'date', label: 'Дата…' },
                    { id: 'backlog', label: 'В бэклог' }
                ]}
            />
            <ChipGroup
                label="Фильтр"
                view="filter"
                initialValue="all"
                options={[
                    { id: 'all', label: 'Все', count: 23 },
                    { id: 'work', label: 'Работа', color: 'group-work', showDot: true, count: 9 }
                ]}
            />
        </div>
    )
}
