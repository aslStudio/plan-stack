import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { SegmentControl } from './SegmentControl'
import { segmentControlSizes } from './model'
import type { SegmentControlProps, SegmentControlValue } from './model'

const meta = {
    title: 'Shared/SegmentControl',
    component: SegmentControl,
    args: {
        'aria-label': 'Вид',
        data: [
            { id: 'list', text: 'Список' },
            { id: 'board', text: 'Канбан' }
        ],
        value: 'list',
        setValue: () => {},
        size: 32
    },
    argTypes: {
        size: { control: 'select', options: segmentControlSizes },
        isDisabled: { control: 'boolean' },
        setValue: { table: { disable: true } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof SegmentControl>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveSegmentControl: React.FC<SegmentControlProps> = (props) => {
    const [value, setValue] = useState<SegmentControlValue>(props.value)

    return <SegmentControl {...props} value={value} setValue={setValue} />
}

export const Playground: Story = {
    render: (args) => <InteractiveSegmentControl {...args} />
}

export const Examples: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <InteractiveSegmentControl
                aria-label="Вид"
                value="list"
                setValue={() => {}}
                data={[
                    { id: 'list', text: 'Список' },
                    { id: 'board', text: 'Канбан' }
                ]}
            />
            <InteractiveSegmentControl
                aria-label="Масштаб"
                value="week"
                setValue={() => {}}
                data={[
                    { id: 'day', text: 'День' },
                    { id: 'week', text: 'Неделя' },
                    { id: 'month', text: 'Месяц' }
                ]}
            />
        </div>
    )
}
