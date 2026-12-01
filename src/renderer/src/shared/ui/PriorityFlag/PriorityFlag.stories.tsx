import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { Chip } from '@/shared/ui/Chip'
import { Icon } from '@/shared/ui/Icon'

import { PriorityFlag } from './PriorityFlag'
import { priorityConfig, priorityLevels } from './model'
import type { PriorityLevel } from './model'

const meta = {
    title: 'Shared/PriorityFlag',
    component: PriorityFlag,
    args: {
        level: 'p1'
    },
    argTypes: {
        level: { control: 'select', options: priorityLevels }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof PriorityFlag>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllPriorities: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {priorityLevels.map((level) => (
                <PriorityFlag key={level} level={level} />
            ))}
        </div>
    )
}

const PriorityChoice: React.FC = () => {
    const [value, setValue] = useState<PriorityLevel>('p1')

    return (
        <div role="group" aria-label="Приоритет" style={{ display: 'flex', gap: 6 }}>
            {priorityLevels.map((level) => (
                <Chip
                    key={level}
                    color={priorityConfig[level].color}
                    isSelected={value === level}
                    onClick={() => setValue(level)}
                >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Icon name="priority-flag" color={priorityConfig[level].color} size={10} />
                        {level.toUpperCase()} · {priorityConfig[level].label}
                    </span>
                </Chip>
            ))}
        </div>
    )
}

export const Choice: Story = {
    render: () => <PriorityChoice />
}
